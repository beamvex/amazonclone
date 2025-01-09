import * as cdk from "aws-cdk-lib";
import { Construct } from "constructs";
import { FrontendStack } from "./frontend-stack";
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class AmzcloneStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // Import frontend stack
    const frontendStack = new FrontendStack(this, "FrontendStack");
  }
}
