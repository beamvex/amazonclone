import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";

export class FrontendStack extends Construct {
  constructor(scope: Construct, id: string) {
    super(scope, id);

    // Build the Vite project for production
    const buildCommand = process.platform === "win32" ? "npm.cmd" : "npm";
    const buildArgs = ["run", "build"];
    const buildOptions = {
      cwd: "packages/frontend",
      stdio: ["ignore", process.stdout, process.stderr],
    };

    const { spawnSync } = require("child_process");
    const buildResult = spawnSync(buildCommand, buildArgs, buildOptions);

    if (buildResult.error) {
      throw new Error(`Failed to build frontend: ${buildResult.error.message}`);
    }
    if (buildResult.status !== 0) {
      throw new Error(
        `Frontend build failed with status ${buildResult.status}`,
      );
    }
    // Create an S3 bucket to store the frontend assets
    const websiteBucket = new cdk.aws_s3.Bucket(this, "WebsiteBucket", {
      websiteIndexDocument: "index.html",
      publicReadAccess: true,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
      blockPublicAccess: new cdk.aws_s3.BlockPublicAccess({
        blockPublicAcls: false,
        blockPublicPolicy: false,
        ignorePublicAcls: false,
        restrictPublicBuckets: false,
      }),
    });

    // Deploy frontend assets from local dist folder to S3
    new cdk.aws_s3_deployment.BucketDeployment(this, "DeployWebsite", {
      sources: [cdk.aws_s3_deployment.Source.asset("packages/frontend/dist")],
      destinationBucket: websiteBucket,
    });

    // Create CloudFront Origin Access Identity
    const originAccessIdentity = new cdk.aws_cloudfront.OriginAccessIdentity(
      this,
      "OAI",
    );

    // Grant read permissions to CloudFront
    websiteBucket.grantRead(originAccessIdentity);

    // Create CloudFront distribution
    const distribution = new cdk.aws_cloudfront.Distribution(
      this,
      "Distribution",
      {
        defaultBehavior: {
          origin: new cdk.aws_cloudfront_origins.S3Origin(websiteBucket, {
            originAccessIdentity,
          }),
          viewerProtocolPolicy:
            cdk.aws_cloudfront.ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          allowedMethods: cdk.aws_cloudfront.AllowedMethods.ALLOW_GET_HEAD,
          cachedMethods: cdk.aws_cloudfront.CachedMethods.CACHE_GET_HEAD,
        },
        defaultRootObject: "index.html",
        errorResponses: [
          {
            httpStatus: 404,
            responseHttpStatus: 200,
            responsePagePath: "/index.html",
          },
        ],
      },
    );

    // Add CloudFront cache invalidation after deployment
    new cdk.aws_s3_deployment.BucketDeployment(this, "InvalidateCache", {
      sources: [cdk.aws_s3_deployment.Source.asset("packages/frontend/dist")],
      destinationBucket: websiteBucket,
      distribution: distribution,
      distributionPaths: ["/*"],
    });

    // Output the CloudFront URL
    new cdk.CfnOutput(this, "DistributionDomainName", {
      value: distribution.distributionDomainName,
      description: "CloudFront Distribution Domain Name",
    });
  }
}
