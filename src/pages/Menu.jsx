import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Badge, Form, InputGroup, Modal } from 'react-bootstrap';
import { CupHot, EggFried, Basket, CupStraw, Search, XLg } from 'react-bootstrap-icons';
import { useCart } from '../context/CartContext';
import './Menu.css';

const Menu = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [showCartModal, setShowCartModal] = useState(false);
  
  const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();

  // Sample menu data
  const menuItems = [
    { id: 1, name: 'Veg Biryani', category: 'main', price: 120, isVeg: true, bestSeller: true, image: 'https://source.unsplash.com/random/300x200/?biryani' },
    { id: 2, name: 'Chicken Biryani', category: 'main', price: 150, isVeg: false, bestSeller: true, image: 'https://source.unsplash.com/random/300x200/?chicken-biryani' },
    { id: 3, name: 'Paneer Tikka', category: 'starter', price: 90, isVeg: true, image: 'https://source.unsplash.com/random/300x200/?paneer-tikka' },
    { id: 4, name: 'Chicken Wings', category: 'starter', price: 110, isVeg: false, image: 'https://source.unsplash.com/random/300x200/?chicken-wings' },
    { id: 5, name: 'Chocolate Shake', category: 'beverage', price: 60, isVeg: true, image: 'https://source.unsplash.com/random/300x200/?chocolate-shake' },
    { id: 6, name: 'Masala Dosa', category: 'breakfast', price: 70, isVeg: true, bestSeller: true, image: 'https://source.unsplash.com/random/300x200/?masala-dosa' },
    { id: 7, name: 'Egg Sandwich', category: 'breakfast', price: 50, isVeg: false, image: 'https://source.unsplash.com/random/300x200/?egg-sandwich' },
    { id: 8, name: 'Cold Coffee', category: 'beverage', price: 55, isVeg: true, image: 'https://source.unsplash.com/random/300x200/?cold-coffee' },
  ];

  const categories = [
    { id: 'all', name: '', icon: <Basket /> },
    { id: 'main', name: '', icon: <EggFried /> },
    { id: 'starter', name: '', icon: <CupHot /> },
    { id: 'beverage', name: '', icon: <CupStraw /> },
    { id: 'breakfast', name: '', icon: <EggFried /> },
  ];

  // Handle search from URL query
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const search = params.get('search');
    if (search) {
      setSearchQuery(search);
    }
  }, [location]);

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`?search=${encodeURIComponent(searchQuery)}`);
  };

  return (
    <Container fluid className="menu-page px-0">
      {/* Hero Section */}
      <div className="menu-hero py-5 text-center text-white">
        <h1 className="display-5 fw-bold">Campus Canteen Menu</h1>
        <p className="lead">Delicious food served fresh daily</p>
      </div>

      {/* Search and Filter */}
      <Container className="my-4">
        <Form onSubmit={handleSearch} className="mb-4">
          <InputGroup>
            <InputGroup.Text>
              <Search />
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search for food items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button variant="warning" type="submit">
              Search
            </Button>
          </InputGroup>
        </Form>

        {/* Category Chips - Mobile */}
        <div className="d-flex flex-wrap gap-2 my-3 d-md-none">
          {categories.map(cat => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? 'warning' : 'outline-secondary'}
              size="sm"
              onClick={() => setActiveCategory(cat.id)}
              className="rounded-pill d-flex align-items-center gap-1"
            >
              {cat.icon}
              {cat.name}
            </Button>
          ))}
        </div>

        {/* Category Chips - Desktop */}
        <div className="d-none d-md-flex justify-content-center gap-3 my-4">
          {categories.map(cat => (
            <Button
              key={cat.id}
              variant={activeCategory === cat.id ? 'warning' : 'outline-secondary'}
              onClick={() => setActiveCategory(cat.id)}
              className="rounded-pill d-flex align-items-center gap-2"
            >
              {cat.icon}
              {cat.name}
            </Button>
          ))}
        </div>
      </Container>

      {/* Menu Items */}
      <Container className="mb-5">
        {filteredItems.length === 0 ? (
          <div className="text-center py-5">
            <h4>No items found</h4>
            <p>Try a different search or category</p>
          </div>
        ) : (
          <Row xs={1} md={2} lg={3} xl={4} className="g-4">
            {filteredItems.map(item => (
              <Col key={item.id}>
                <Card className="h-100 menu-item-card shadow-sm">
                  <div className="position-relative">
                    <div className="menu-item-image" style={{ 
                      backgroundImage: `url(${item.image})` 
                    }}>
                      {item.bestSeller && (
                        <Badge pill bg="danger" className="position-absolute top-0 start-0 m-2">
                          Bestseller
                        </Badge>
                      )}
                      <Badge 
                        pill 
                        bg={item.isVeg ? 'success' : 'danger'} 
                        className="position-absolute top-0 end-0 m-2"
                      >
                        {item.isVeg ? 'VEG' : 'NON-VEG'}
                      </Badge>
                    </div>
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="d-flex justify-content-between align-items-start">
                      <span>{item.name}</span>
                      <span className="text-warning fw-bold">₹{item.price}</span>
                    </Card.Title>
                    <Card.Text className="text-muted small">
                      {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                    </Card.Text>
                    <Button 
                      variant="warning" 
                      className="mt-auto text-white"
                      onClick={() => addToCart(item)}
                    >
                      Add to Cart
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </Container>

      {/* Cart Preview - Mobile */}
      {cartItems.length > 0 && (
        <div className="d-md-none fixed-bottom bg-white shadow-lg p-3 border-top">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <Badge pill bg="danger" className="me-2">
                {getTotalItems()}
              </Badge>
              <span>Items in Cart • ₹{getTotalPrice()}</span>
            </div>
            <Button variant="success"  size="sm"  as={Link} to="/cart">
              View Cart
            </Button>
          </div>
        </div>
      )}

      {/* Cart Preview - Desktop */}
      {cartItems.length > 0 && (
        <div className="d-none d-md-block fixed-bottom bg-white shadow-lg p-3 border-top">
          <div className="container">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <Badge pill bg="danger" className="me-2">
                  {getTotalItems()}
                </Badge>
                <span>Items in Cart • Total: ₹{getTotalPrice()}</span>
              </div>
              <div>
                <Button variant="outline-secondary" className="me-2"  as={Link} to="/cart">
                  View Cart
                </Button>
                <Button variant="success" as={Link} to="/cart">
                  Checkout
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      <Modal show={showCartModal} onHide={() => setShowCartModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Your Cart</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {cartItems.length === 0 ? (
            <p className="text-center py-4">Your cart is empty</p>
          ) : (
            <>
              {cartItems.map(item => (
                <div key={item.id} className="d-flex justify-content-between align-items-center mb-3 p-2 border-bottom">
                  <div>
                    <h6 className="mb-0">{item.name}</h6>
                    <small className="text-muted">₹{item.price} each</small>
                  </div>
                  <div className="d-flex align-items-center">
                    <Button 
                      variant="outline-secondary" 
                      size="sm" 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </Button>
                    <span className="mx-3">{item.quantity}</span>
                    <Button 
                      variant="outline-secondary" 
                      size="sm" 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </Button>
                    <span className="mx-3 fw-bold">₹{item.price * item.quantity}</span>
                    <Button 
                      variant="outline-danger" 
                      size="sm" 
                      onClick={() => removeFromCart(item.id)}
                    >
                      <XLg />
                    </Button>
                  </div>
                </div>
              ))}
              <div className="d-flex justify-content-between mt-4 pt-3 border-top">
                <h5>Total:</h5>
                <h5>₹{getTotalPrice()}</h5>
              </div>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowCartModal(false)}>
            Continue Shopping
          </Button>
          <Button variant="success" as={Link} to="/cart" onClick={() => setShowCartModal(false)}>
            Proceed to Checkout
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default Menu;