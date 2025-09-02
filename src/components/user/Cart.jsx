import { useContext } from 'react';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import { CartContext } from '../../context/CartContext';

const Cart = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity,
    getCartTotal 
  } = useContext(CartContext);

  return (
    <div className="border p-3 rounded-3">
      <h4 className="mb-3">Your Cart</h4>
      
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <ListGroup>
            {cartItems.map((item) => (
              <ListGroup.Item key={item._id} className="d-flex justify-content-between align-items-center">
                <div>
                  <strong>{item.name}</strong>
                  <div className="text-muted">₹{item.price}</div>
                </div>
                <div className="d-flex align-items-center">
                  <Button 
                    variant="outline-secondary" 
                    size="sm"
                    onClick={() => updateQuantity(item._id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </Button>
                  <Badge bg="light" text="dark" className="mx-2">
                    {item.quantity}
                  </Badge>
                  <Button 
                    variant="outline-secondary" 
                    size="sm"
                    onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  >
                    +
                  </Button>
                  <Button 
                    variant="outline-danger" 
                    size="sm" 
                    className="ms-2"
                    onClick={() => removeFromCart(item._id)}
                  >
                    ×
                  </Button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>

          <div className="mt-3 d-flex justify-content-between align-items-center">
            <h5>Total: ₹{getCartTotal()}</h5>
            <Button variant="success" size="lg">
              Proceed to Checkout
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;