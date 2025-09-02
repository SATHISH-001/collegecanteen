import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Container, 
  Row, 
  Col, 
  Card, 
  ListGroup, 
  Button, 
  Alert,
  Spinner,
  Modal
} from "react-bootstrap";
import { 
  Cart3, 
  Trash, 
  ArrowLeft, 
  CheckCircle,
  Clock,
  CurrencyDollar
} from "react-bootstrap-icons";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "./Cart.css";

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const deliveryFee = subtotal > 50 ? 0 : 5.99; // Free delivery over $50
  const total = subtotal + tax + deliveryFee;

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity > 0) {
      updateQuantity(itemId, newQuantity);
    }
  };

  const handleCheckout = () => {
    if (!user) {
      navigate("/login", { state: { from: "/cart" } });
      return;
    }
    setShowCheckoutModal(true);
  };

  const confirmOrder = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setOrderSuccess(true);
      clearCart();
    }, 2000);
  };

  if (cartItems.length === 0 && !orderSuccess) {
    return (
      <Container className="empty-cart">
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <Cart3 size={48} className="text-muted mb-4" />
            <h3>Your cart is empty</h3>
            <p className="text-muted mb-4">
              Looks like you haven't added anything to your cart yet
            </p>
            <Button variant="warning" as={Link} to="/menu">
              Browse Menu
            </Button>
          </Col>
        </Row>
      </Container>
    );
  }

  if (orderSuccess) {
    return (
      <Container className="order-success">
        <Row className="justify-content-center">
          <Col md={8} className="text-center">
            <CheckCircle size={48} className="text-success mb-4" />
            <h3>Order Placed Successfully!</h3>
            <p className="text-muted mb-4">
              Your food is being prepared. You'll receive a confirmation shortly.
            </p>
            <div className="d-flex justify-content-center gap-3">
              <Button variant="outline-dark" as={Link} to="/menu">
                Order Again
              </Button>
              <Button variant="warning" as={Link} to="/orders">
                View Orders
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <div className="cart-page">
      <Container>
        <Row>
          <Col lg={8}>
            <div className="d-flex align-items-center mb-4">
              <Button 
                variant="outline-secondary" 
                onClick={() => navigate(-1)} 
                className="me-3"
              >
                <ArrowLeft />
              </Button>
              <h2 className="mb-0">Your Cart ({cartItems.length})</h2>
            </div>

            <Card className="mb-4">
              <ListGroup variant="flush">
                {cartItems.map((item) => (
                  <ListGroup.Item key={item.id} className="cart-item">
                    <Row className="align-items-center">
                      <Col xs={3} md={2}>
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="cart-item-img"
                        />
                      </Col>
                      <Col xs={9} md={10}>
                        <div className="d-flex justify-content-between">
                          <div>
                            <h5 className="mb-1">{item.name}</h5>
                            <p className="text-muted mb-2">₹{item.price.toFixed(2)}</p>
                          </div>
                          <Button 
                            variant="outline-danger" 
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                            className="ms-2"
                          >
                            <Trash />
                          </Button>
                        </div>
                        <div className="d-flex align-items-center mt-2">
                          <Button 
                            variant="outline-secondary" 
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            -
                          </Button>
                          <span className="mx-3">{item.quantity}</span>
                          <Button 
                            variant="outline-secondary" 
                            size="sm"
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                          >
                            +
                          </Button>
                          <span className="ms-auto fw-bold">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </Col>
                    </Row>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="summary-card">
              <Card.Header className="bg-white">
                <h5 className="mb-0">Order Summary</h5>
              </Card.Header>
              <Card.Body>
                <ListGroup variant="flush">
                  <ListGroup.Item className="d-flex justify-content-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between">
                    <span>Tax (10%)</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee.toFixed(2)}</span>
                  </ListGroup.Item>
                  <ListGroup.Item className="d-flex justify-content-between fw-bold fs-5">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                  </ListGroup.Item>
                </ListGroup>

                <Alert variant="info" className="mt-3">
                  <div className="d-flex align-items-center">
                    <Clock className="me-2" />
                    <span>Estimated delivery time: 30-45 mins</span>
                  </div>
                </Alert>

                <Button 
                  variant="warning" 
                  size="lg" 
                  className="w-100 mt-3"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Checkout Confirmation Modal */}
      <Modal show={showCheckoutModal} onHide={() => setShowCheckoutModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Your Order</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="d-flex align-items-center mb-3">
            <CurrencyDollar size={24} className="text-warning me-2" />
            <h5 className="mb-0">Total: ₹{total.toFixed(2)}</h5>
          </div>
          <p>Your order will be delivered to:</p>
          <p className="fw-bold">{user?.address || "Campus Main Building"}</p>
          <Alert variant="warning" className="mt-3">
            Please verify your delivery address before confirming
          </Alert>
        </Modal.Body>
        <Modal.Footer>
          <Button 
            variant="secondary" 
            onClick={() => setShowCheckoutModal(false)}
          >
            Cancel
          </Button>
          <Button 
            variant="warning" 
            onClick={confirmOrder}
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" className="me-2" />
                Processing...
              </>
            ) : (
              "Confirm Order"
            )}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Cart;