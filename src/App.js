import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";

import Card from "react-bootstrap/Card";

import Navbar from "react-bootstrap/Navbar";

function App() {
  return (
    <>
      <div className="App">
        <Navbar expand="lg" className="bg-body-tertiary">
          <Container fluid>
            <Navbar.Collapse id="navbarScroll">
              <Form className="d-flex">
                <Form.Control
                  type="search"
                  placeholder="Search"
                  className="me-2"
                  aria-label="Search"
                />
                <Button variant="outline-success">Search</Button>
              </Form>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        <div className="container text-center mt-5">
          <h1 className="display-4 fw-bold text-primary mb-3">
            Welcome to Oussama's Store
          </h1>
          <p className="lead text-muted">
            Discover high-performance Alienware laptops built for gamers and{" "}
            <br />
            creators. Speed, power, and futuristic design — all in one place.
          </p>
        </div>
      </div>

      <div id="card">
        <Card style={{ width: "18rem" }}>
          <Card.Img
            variant="top"
            src="./product1.jpg"
            style={{ width: "17rem", height: "17rem" }}
          />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>
        <Card style={{ width: "18rem" }}>
          <Card.Img
            variant="top"
            src="./product2.jfif"
            style={{ width: "17rem", height: "17rem" }}
          />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>
        <Card style={{ width: "18rem" }}>
          <Card.Img
            variant="top"
            src="./product3.jpg"
            style={{ width: "17rem", height: "17rem" }}
          />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>
      </div>
      <footer
        style={{
          backgroundColor: "#F8F9FA",

          paddingBottom: "0%",
          textAlign: "center",
        }}
      >
        <p>© {new Date().getFullYear()} MyCompany. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
