import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import {
  Container,
  Nav,
  Navbar,
  Button,
  Badge,
  Form,
  InputGroup,
  Dropdown,
  Offcanvas
} from "react-bootstrap";
import { 
  CupHotFill, 
  Cart3, 
  PersonCircle, 
  Search, 
  List 
} from "react-bootstrap-icons";
import "./Header.css";

const Header = () => {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
    setShowMobileMenu(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/menu?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setShowMobileMenu(false);
    }
  };

  return (
    <>
      {/* Desktop Header */}
      <Navbar bg="white" expand="lg" sticky="top" className="desktop-header d-none d-lg-block shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center me-4">
            <CupHotFill className="text-warning me-2" size={28} />
            <span className="fw-bold fs-4 text-dark">Campus Bites</span>
          </Navbar.Brand>

          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className="fw-medium">
              Home
            </Nav.Link>
            <Nav.Link as={Link} to="/menu" className="fw-medium">
              Our Menu
            </Nav.Link>
          </Nav>

          <div className="d-flex align-items-center">
            <Form onSubmit={handleSearch} className="search-form me-3">
              <InputGroup>
                <Form.Control
                  type="search"
                  placeholder="Search burgers, pizza, drinks..."
                  className="border-end-0"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ minWidth: "250px" }}
                />
                <Button variant="warning" type="submit" className="text-white border-start-0">
                  <Search />
                </Button>
              </InputGroup>
            </Form>

            <Nav.Link as={Link} to="/cart" className="position-relative mx-2">
              <Cart3 size={20} className="text-dark" />
              {cartItems.length > 0 && (
                <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle">
                  {cartItems.length}
                </Badge>
              )}
            </Nav.Link>

            {user ? (
              <Dropdown align="end">
                <Dropdown.Toggle 
                  variant="light" 
                  className="d-flex align-items-center bg-white border-0"
                >
                  <PersonCircle className="text-dark me-2" size={18} />
                  <span className="text-dark">{user.name}</span>
                </Dropdown.Toggle>
                <Dropdown.Menu className="mt-2 shadow-sm">
                  <Dropdown.Item as={Link} to="/profile">My Profile</Dropdown.Item>
                  <Dropdown.Item as={Link} to="/orders">My Orders</Dropdown.Item>
                  {user?.is_admin && (
                    <Dropdown.Item as={Link} to="/admin/manage-home">
                      Admin Panel
                    </Dropdown.Item>
                  )}
                  <Dropdown.Divider />
                  <Dropdown.Item onClick={handleLogout} className="text-danger">
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            ) : (
              <div className="d-flex">
                <Button 
                  variant="outline-dark" 
                  as={Link} 
                  to="/login" 
                  className="me-2"
                >
                  Login
                </Button>
                <Button 
                  variant="warning" 
                  as={Link} 
                  to="/register" 
                  className="text-white"
                >
                  Register
                </Button>
              </div>
            )}
          </div>
        </Container>
      </Navbar>

      {/* Mobile Header */}
      <Navbar bg="white" sticky="top" className="mobile-header d-lg-none shadow-sm">
        <Container className="d-flex justify-content-between align-items-center">
          <Button 
            variant="outline-dark" 
            onClick={() => setShowMobileMenu(true)}
            className="border-0"
          >
            <List size={20} />
          </Button>

          <Navbar.Brand as={Link} to="/" className="d-flex align-items-center mx-0">
            <CupHotFill className="text-warning me-1" size={20} />
            <span className="fw-bold fs-5 text-dark">Campus Bites</span>
          </Navbar.Brand>

          <div className="d-flex align-items-center">
            {user && (
              <Link to="/cart" className="position-relative me-3">
                <Cart3 size={20} className="text-dark" />
                {cartItems.length > 0 && (
                  <Badge 
                    pill 
                    bg="danger" 
                    className="position-absolute top-0 start-100 translate-middle"
                    style={{ fontSize: '0.6rem' }}
                  >
                    {cartItems.length}
                  </Badge>
                )}
              </Link>
            )}
            
            {user ? (
              <PersonCircle 
                size={20} 
                className="text-dark" 
                onClick={() => navigate('/profile')}
                style={{ cursor: 'pointer' }}
              />
            ) : (
              <Button 
                variant="outline-dark" 
                as={Link} 
                to="/login" 
                size="sm"
                className="px-2 py-1"
              >
                Login
              </Button>
            )}
          </div>
        </Container>
      </Navbar>

      {/* Mobile Menu Offcanvas */}
      <Offcanvas 
        show={showMobileMenu} 
        onHide={() => setShowMobileMenu(false)}
        placement="start"
        className="mobile-menu"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="d-flex align-items-center">
            <CupHotFill className="text-warning me-2" size={24} />
            <span className="fw-bold">Campus Bites</span>
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="d-flex flex-column">
          <Form onSubmit={handleSearch} className="mb-4">
            <InputGroup>
              <Form.Control
                type="search"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button variant="warning" type="submit" className="text-white">
                <Search />
              </Button>
            </InputGroup>
          </Form>

          <Nav className="flex-column mb-4">
            <Nav.Link 
              as={Link} 
              to="/" 
              onClick={() => setShowMobileMenu(false)}
              className="fw-medium py-2"
            >
              Home
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/menu" 
              onClick={() => setShowMobileMenu(false)}
              className="fw-medium py-2"
            >
              Our Menu
            </Nav.Link>
            {user && (
              <>
                <Nav.Link 
                  as={Link} 
                  to="/orders" 
                  onClick={() => setShowMobileMenu(false)}
                  className="fw-medium py-2"
                >
                  My Orders
                </Nav.Link>
                {user?.is_admin && (
                  <Nav.Link 
                    as={Link} 
                    to="/admin/manage-home" 
                    onClick={() => setShowMobileMenu(false)}
                    className="fw-medium py-2"
                  >
                    Admin Panel
                  </Nav.Link>
                )}
                <Nav.Link 
                  as={Link} 
                  to="/profile" 
                  onClick={() => setShowMobileMenu(false)}
                  className="fw-medium py-2"
                >
                  My Profile
                </Nav.Link>
              </>
            )}
          </Nav>

          <div className="mt-auto pt-3 border-top">
            {user ? (
              <div className="d-grid gap-2">
                <div className="text-center mb-2">
                  <small className="text-muted">Logged in as {user.name}</small>
                </div>
                <Button 
                  variant="outline-danger" 
                  onClick={handleLogout}
                  className="w-100"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <div className="d-grid gap-2">
                <Button 
                  variant="outline-dark" 
                  as={Link} 
                  to="/login" 
                  onClick={() => setShowMobileMenu(false)}
                  className="w-100"
                >
                  Login
                </Button>
                <Button 
                  variant="warning" 
                  as={Link} 
                  to="/register" 
                  onClick={() => setShowMobileMenu(false)}
                  className="w-100 text-white"
                >
                  Register
                </Button>
              </div>
            )}
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default Header;