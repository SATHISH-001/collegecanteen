import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { useContext } from 'react';
import { CartContext } from '../../context/CartContext';

const MenuItem = ({ item }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <Card className="h-100">
      <Card.Img 
        variant="top" 
        src={item.image || '/images/food-placeholder.jpg'} 
        alt={item.name}
        style={{ height: '200px', objectFit: 'cover' }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title>{item.name}</Card.Title>
        <Card.Text className="text-muted">{item.category}</Card.Text>
        <Card.Text>{item.description}</Card.Text>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="fw-bold">₹{item.price}</span>
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => addToCart(item)}
          >
            Add to Cart
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
};

export default MenuItem;