import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Container, 
  Row, 
  Col, 
  Card, 
  Carousel, 
  Button, 
  Badge,
  Spinner,
  Alert
} from "react-bootstrap";
import { 
  StarFill, 
  Clock, 
  Fire, 
  CupHot, 
  Basket, 
  ArrowRight 
} from "react-bootstrap-icons";
import "./Home.css";
import { useCart } from "../context/CartContext";

// Icon mapping for categories
const iconMap = {
  Fire: Fire,
  CupHot: CupHot,
  Basket: Basket,
  Clock: Clock,
  Star: StarFill
};

const Home = () => {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [popularCategories, setPopularCategories] = useState([]);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { cartItems, addToCart } = useCart();

  // Helper functions for cart totals
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  useEffect(() => {
    // Simulate API call with sample data
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        
        // Sample data - replace with actual API calls
        const sampleFeaturedItems = [
          {
            id: 1,
            name: "Veg Biryani",
            description: "Fragrant rice with mixed vegetables and spices",
            price: 120,
            rating: 4.5,
            prep_time: 20,
            image_url: "https://source.unsplash.com/random/300x200/?biryani",
            icon_name: "Fire"
          },
          {
            id: 2,
            name: "Paneer Tikka",
            description: "Grilled cottage cheese with spices",
            price: 90,
            rating: 4.2,
            prep_time: 15,
            image_url: "https://source.unsplash.com/random/300x200/?paneer",
            icon_name: "Fire"
          },
          {
            id: 3,
            name: "Chocolate Shake",
            description: "Creamy chocolate milkshake",
            price: 60,
            rating: 4.7,
            prep_time: 5,
            image_url: "https://source.unsplash.com/random/300x200/?milkshake",
            icon_name: "CupHot"
          }
        ];
        
        const sampleCategories = [
          { id: 1, name: "Main Course", item_count: 12, icon_name: "Basket" },
          { id: 2, name: "Starters", item_count: 8, icon_name: "Fire" },
          { id: 3, name: "Beverages", item_count: 6, icon_name: "CupHot" },
          { id: 4, name: "Breakfast", item_count: 10, icon_name: "Clock" }
        ];
        
        const sampleBanners = [
          {
            id: 1,
            title: "Welcome to Campus Bites",
            subtitle: "Delicious food delivered to your dorm",
            image_url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
            button_text: "Order Now",
            button_link: "/menu"
          }
        ];
        
        setFeaturedItems(sampleFeaturedItems);
        setPopularCategories(sampleCategories);
        setBanners(sampleBanners);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError("Failed to load content. Please try again later.");
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <Spinner animation="border" variant="warning" />
        <p className="mt-2">Loading delicious content...</p>
      </div>
    );
  }

  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
        <div className="text-center mt-3">
          <Button variant="warning" onClick={() => window.location.reload()}>
            Try Again
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-banner">
        {banners.length > 0 ? (
          <Carousel fade>
            {banners.map((banner) => (
              <Carousel.Item key={banner.id}>
                <img
                  className="d-block w-100"
                  src={banner.image_url}
                  alt={banner.title}
                />
                <Carousel.Caption>
                  <h1>{banner.title}</h1>
                  <p>{banner.subtitle}</p>
                  <Button variant="warning" as={Link} to={banner.button_link || "/menu"}>
                    {banner.button_text || "Order Now"} <ArrowRight />
                  </Button>
                </Carousel.Caption>
              </Carousel.Item>
            ))}
          </Carousel>
        ) : (
          // Fallback carousel if no banners
          <Carousel fade>
            <Carousel.Item>
              <img
                className="d-block w-100"
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
                alt="Campus dining"
              />
              <Carousel.Caption>
                <h1>Welcome to Campus Bites</h1>
                <p>Delicious food delivered to your dorm or picked up in minutes</p>
                <Button variant="warning" as={Link} to="/menu">
                  Order Now <ArrowRight />
                </Button>
              </Carousel.Caption>
            </Carousel.Item>
          </Carousel>
        )}
      </section>

      {/* Featured Items */}
      <section className="featured-items py-5">
        <Container>
          <h2 className="section-title mb-4">
            <Fire className="me-2" /> Today's Specials
          </h2>
          {featuredItems.length > 0 ? (
            <Row>
              {featuredItems.map((item) => {
                const IconComponent = iconMap[item.icon_name] || Fire;
                return (
                  <Col key={item.id} md={4} className="mb-4">
                    <Card className="h-100 food-card">
                      <div className="food-img-container">
                        <Card.Img variant="top" src={item.image_url} />
                        <Badge bg="danger" className="rating-badge">
                          <StarFill className="me-1" /> {item.rating}
                        </Badge>
                        <Badge bg="secondary" className="time-badge">
                          <Clock className="me-1" /> {item.prep_time} min
                        </Badge>
                      </div>
                      <Card.Body>
                        <Card.Title>{item.name}</Card.Title>
                        <Card.Text>{item.description}</Card.Text>
                      </Card.Body>
                      <Card.Footer className="d-flex justify-content-between align-items-center">
                        <span className="price">₹{parseFloat(item.price).toFixed(2)}</span>
                        <Button 
                          variant="warning" 
                          size="sm"
                          onClick={() => addToCart(item)}
                        >
                          Add to Cart
                        </Button>
                      </Card.Footer>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          ) : (
            <div className="text-center py-4">
              <p className="lead">No featured items available at the moment.</p>
              <Button as={Link} to="/menu" variant="outline-warning">
                Browse Full Menu
              </Button>
            </div>
          )}
        </Container>
      </section>

      {/* Categories */}
      <section className="categories py-5 bg-light">
        <Container>
          <h2 className="section-title mb-4">Popular Categories</h2>
          {popularCategories.length > 0 ? (
            <Row>
              {popularCategories.map((category) => {
                const IconComponent = iconMap[category.icon_name] || Basket;
                return (
                  <Col key={category.id} sm={6} md={3} className="mb-4">
                    <Card 
                      as={Link} 
                      to={`/menu?category=${category.name.toLowerCase()}`} 
                      className="category-card h-100"
                    >
                      <Card.Body className="text-center">
                        <div className="category-icon mb-3">
                          <IconComponent size={24} />
                        </div>
                        <Card.Title>{category.name}</Card.Title>
                        <Card.Text>{category.item_count} items</Card.Text>
                      </Card.Body>
                    </Card>
                  </Col>
                );
              })}
            </Row>
          ) : (
            <div className="text-center py-4">
              <p className="lead">No categories available at the moment.</p>
            </div>
          )}
        </Container>
      </section>

      {/* Call to Action */}
      <section className="cta-section py-5 text-center">
        <Container>
          <h2>Hungry? We're open now!</h2>
          <p className="lead mb-4">Place your order and enjoy delicious campus food</p>
          <Button variant="warning" size="lg" as={Link} to="/menu">
            View Full Menu
          </Button>
        </Container>
      </section>
      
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
            <Button variant="success" size="sm" as={Link} to="/cart">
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
                <Button variant="outline-secondary" className="me-2" as={Link} to="/cart">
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
    </div>
  );
};

export default Home;