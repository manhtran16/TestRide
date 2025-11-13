import { Navbar, Nav, Container, Button } from 'react-bootstrap';

function NavBar({ user, currentPage, onNavigate, onLogout }) {
  if (user.role === 'admin') {
    return (
      <Navbar variant="dark" expand="lg" className="gradient-navbar shadow-sm">
        <Container>
          <Navbar.Brand className="fw-bold">
            <span style={{ fontSize: '1.3rem' }}>👨‍💼</span>{' '}
            Admin - Quản lý thi bằng lái
          </Navbar.Brand>
          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="me-auto">
              <Nav.Link 
                active={currentPage === 'adminDashboard'} 
                onClick={() => onNavigate('adminDashboard')}
                className="px-3"
              >
                Dashboard
              </Nav.Link>
              <Nav.Link 
                active={currentPage === 'questions'} 
                onClick={() => onNavigate('questions')}
                className="px-3"
              >
                 Quản lý câu hỏi
              </Nav.Link>
              <Nav.Link 
                active={currentPage === 'users'} 
                onClick={() => onNavigate('users')}
                className="px-3"
              >
                Quản lý người dùng
              </Nav.Link>
            </Nav>
            <Navbar.Text className="me-3" style={{ color: 'rgba(255,255,255,0.9)' }}>
               {user.fullName || user.username}
            </Navbar.Text>
            <Button variant="outline-light" size="sm" onClick={onLogout} className="logout-btn">
              Đăng xuất
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    );
  }

  return (
    <Navbar variant="dark" expand="lg" className="gradient-navbar shadow-sm">
      <Container>
        <Navbar.Brand className="fw-bold">
          <span style={{ fontSize: '1.5rem' }}>🏍️</span>{' '}
          Ôn thi bằng lái xe máy
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link 
              active={currentPage === 'examSelector'} 
              onClick={() => onNavigate('examSelector')}
              className="px-3"
            >
               Thi thử
            </Nav.Link>
            <Nav.Link 
              active={currentPage === 'history'} 
              onClick={() => onNavigate('history')}
              className="px-3"
            >
               Lịch sử thi
            </Nav.Link>
          </Nav>
          <Navbar.Text className="me-3" style={{ color: 'rgba(255,255,255,0.9)' }}>
             {user.fullName || user.username}
          </Navbar.Text>
          <Button variant="outline-light" size="sm" onClick={onLogout} className="logout-btn">
             Đăng xuất
          </Button>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
