import { Container, Nav, Navbar } from "react-bootstrap";

function App() {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container fluid>
          <Navbar.Brand href="#home">Nile</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#about">About</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="mt-4">
        <h1>Welcome to Nile online store</h1>
        <div className="row">
          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 1" />
              <div className="card-body">
                <h5 className="card-title">Premium Coffee Maker</h5>
                <p className="card-text">Automatic drip coffee maker with built-in grinder.</p>
                <p className="card-text"><strong>$129.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>
          
          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 2" />
              <div className="card-body">
                <h5 className="card-title">Wireless Earbuds</h5>
                <p className="card-text">High-quality wireless earbuds with noise cancellation.</p>
                <p className="card-text"><strong>$89.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 3" />
              <div className="card-body">
                <h5 className="card-title">Smart Watch</h5>
                <p className="card-text">Fitness tracker with heart rate monitor.</p>
                <p className="card-text"><strong>$199.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 4" />
              <div className="card-body">
                <h5 className="card-title">Robot Vacuum</h5>
                <p className="card-text">Smart robot vacuum with mapping technology.</p>
                <p className="card-text"><strong>$299.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 5" />
              <div className="card-body">
                <h5 className="card-title">Gaming Mouse</h5>
                <p className="card-text">RGB gaming mouse with adjustable DPI.</p>
                <p className="card-text"><strong>$59.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 6" />
              <div className="card-body">
                <h5 className="card-title">Mechanical Keyboard</h5>
                <p className="card-text">RGB mechanical keyboard with blue switches.</p>
                <p className="card-text"><strong>$119.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 7" />
              <div className="card-body">
                <h5 className="card-title">4K Monitor</h5>
                <p className="card-text">32-inch 4K monitor with HDR support.</p>
                <p className="card-text"><strong>$399.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 8" />
              <div className="card-body">
                <h5 className="card-title">Smart Speaker</h5>
                <p className="card-text">Voice-controlled smart speaker with premium sound.</p>
                <p className="card-text"><strong>$79.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 9" />
              <div className="card-body">
                <h5 className="card-title">Electric Kettle</h5>
                <p className="card-text">Temperature-controlled electric kettle.</p>
                <p className="card-text"><strong>$49.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 10" />
              <div className="card-body">
                <h5 className="card-title">Blender</h5>
                <p className="card-text">High-speed blender for smoothies and more.</p>
                <p className="card-text"><strong>$149.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 11" />
              <div className="card-body">
                <h5 className="card-title">Air Purifier</h5>
                <p className="card-text">HEPA air purifier for clean indoor air.</p>
                <p className="card-text"><strong>$179.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 12" />
              <div className="card-body">
                <h5 className="card-title">Desk Lamp</h5>
                <p className="card-text">LED desk lamp with adjustable brightness.</p>
                <p className="card-text"><strong>$39.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 13" />
              <div className="card-body">
                <h5 className="card-title">Wireless Charger</h5>
                <p className="card-text">Fast wireless charging pad for smartphones.</p>
                <p className="card-text"><strong>$29.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 14" />
              <div className="card-body">
                <h5 className="card-title">Portable SSD</h5>
                <p className="card-text">1TB portable SSD with USB-C connection.</p>
                <p className="card-text"><strong>$159.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 15" />
              <div className="card-body">
                <h5 className="card-title">Webcam</h5>
                <p className="card-text">1080p webcam with built-in microphone.</p>
                <p className="card-text"><strong>$69.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>

          <div className="col-md-3 mb-4">
            <div className="card">
              <img src="https://placehold.co/400x300" className="card-img-top" alt="Product 16" />
              <div className="card-body">
                <h5 className="card-title">USB Hub</h5>
                <p className="card-text">7-port USB hub with power delivery.</p>
                <p className="card-text"><strong>$45.99</strong></p>
                <button className="btn btn-primary">Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}

export default App;
