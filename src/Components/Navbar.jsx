import React from "react";
import { Navbar, Container, Nav, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../services/authService";

const AppNavbar = () => {
  const user = getCurrentUser();

  return (
    <Navbar
      expand="lg"
      className="shadow-sm"
      style={{
        background: "linear-gradient(90deg, #ff6f3c, #ff9f45, #2563eb)",
      }}
    >
      <Container>
        {/* Logo / Brand */}
        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold text-white fs-3"
          style={{ letterSpacing: "1px" }}
        >
           FoodFinder
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" className="bg-light" />
        <Navbar.Collapse id="main-navbar" className="justify-content-end">
          <Nav className="align-items-center gap-3">
            <Nav.Link as={Link} to="/" className="text-white fw-semibold">
              Home
            </Nav.Link>

            <Nav.Link as={Link} to="/top-rated" className="text-white fw-semibold">
               Top Rated
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/add-restaurant"
              className="text-white fw-semibold"
            >
              Add
            </Nav.Link>

            {/* Auth Buttons */}
            {!user ? (
              <>
                <Button
                  as={Link}
                  to="/login"
                  variant="light"
                  size="sm"
                  className="px-3 fw-semibold"
                >
                  Login
                </Button>
                <Button
                  as={Link}
                  to="/signup"
                  variant="outline-light"
                  size="sm"
                  className="px-3 fw-semibold"
                >
                  Signup
                </Button>
              </>
            ) : (
              <>
                <span className="text-white fw-semibold me-3">
                   {user.email}
                </span>

                <Button
                  variant="dark"
                  size="sm"
                  onClick={logoutUser}
                  className="px-3"
                >
                  Logout
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default AppNavbar;
