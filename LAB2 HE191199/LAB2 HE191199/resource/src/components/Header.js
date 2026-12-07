import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { FaFilm } from 'react-icons/fa';

function Header({ totalTickets }) {
  return (
    <Navbar bg="light" variant="light" expand="lg" className="border-bottom">
      <Container>
        <Navbar.Brand href="#home">
          <FaFilm /> CINEMA TICKET: Sang Duy CINEMA
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#movies">Movies</Nav.Link>
            <Nav.Link href="#movies">Now Showing</Nav.Link>
            <Nav.Link href="#movies">Coming Soon</Nav.Link>
            <Nav.Link href="#my-tickets">My Tickets ({totalTickets})</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;