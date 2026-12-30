import { Outlet, Link, NavLink } from 'react-router-dom';
import { Navbar, Container, Nav } from 'react-bootstrap';

export default function MainLayout() {
  return (
    <>
      <Navbar expand="md" variant="dark" className="cb-navbar shadow-sm">
        <Container style={{ maxWidth: 1140 }}>
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
            <span
              className="d-inline-block rounded-circle"
              style={{ width: 10, height: 10, backgroundColor: 'var(--cyan)' }}
              aria-hidden="true"
            />
            ConsultBook
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="cb-main-nav" />
          <Navbar.Collapse id="cb-main-nav">
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="/student" end>
                Student
              </Nav.Link>
              <Nav.Link as={NavLink} to="/lecturers">
                Lecturers
              </Nav.Link>
              <Nav.Link as={NavLink} to="/lecturer" end>
                Lecturer
              </Nav.Link>
              <Nav.Link as={NavLink} to="/admin" end>
                Admin
              </Nav.Link>
            </Nav>
            <Nav className="ms-auto">
              <Nav.Link as={NavLink} to="/login">
                Login
              </Nav.Link>
              <Nav.Link as={NavLink} to="/register">
                Register
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <div className="cb-accent-bar" aria-hidden="true" />

      <main className="w-100">
        <Container className="cb-main py-4">
          <Outlet />
        </Container>
      </main>

      <footer className="cb-footer py-3 mt-auto">
        <Container
          style={{ maxWidth: 1140 }}
          className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small"
        >
          <span>ConsultBook — University Lecturer Consultation Booking System</span>
          <span>University of Sri Jayewardenepura · CSC 1051</span>
        </Container>
      </footer>
    </>
  );
}
