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
  Spinner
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

const Home = () => {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [popularCategories, setPopularCategories] = useState([]);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all data in parallel
        const [featuredRes, categoriesRes, bannersRes] = await Promise.all([
          fetch('/api/content/featured-items'),
          fetch('/api/content/categories'),
          fetch('/api/content/banners')
        ]);

        const featuredData = await featuredRes.json();
        const categoriesData = await categoriesRes.json();
        const bannersData = await bannersRes.json();

        setFeaturedItems(featuredData);
        setPopularCategories(categoriesData);
        setBanners(bannersData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <Spinner animation="border" variant="warning" />
      </div>
    );
  }

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <section className="hero-banner">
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
      </section>

      {/* Featured Items */}
      <section className="featured-items py-5">
        <Container>
          <h2 className="section-title mb-4">
            <Fire className="me-2" /> Today's Specials
          </h2>
          <Row>
            {featuredItems.map((item) => (
              <Col key={item.id} md={4} className="mb-4">
                <Card className="h-100 food-card">
                  <div className="food-img-container">
                    <Card.Img variant="top" src={item.image_url} />
                    <Badge bg="danger" className="rating-badge">
                      <StarFill className="me-1" /> {item.rating || 4.5}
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
                    <span className="price">₹{item.price.toFixed(2)}</span>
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
            ))}
          </Row>
        </Container>
      </section>

      {/* Categories */}
      <section className="categories py-5 bg-light">
        <Container>
          <h2 className="section-title mb-4">Popular Categories</h2>
          <Row>
            {popularCategories.map((category) => (
              <Col key={category.id} sm={6} md={3} className="mb-4">
                <Card as={Link} to={`/menu?category=${category.name.toLowerCase()}`} className="category-card h-100">
                  <Card.Body className="text-center">
                    <div className="category-icon mb-3">
                      {getCategoryIcon(category.icon)}
                    </div>
                    <Card.Title>{category.name}</Card.Title>
                    <Card.Text>{category.item_count} items</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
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
    </div>
  );
};

// Helper function to get icon component based on icon name
const getCategoryIcon = (iconName) => {
  switch(iconName) {
    case 'fire':
      return <Fire size={24} />;
    case 'cup':
      return <CupHot size={24} />;
    case 'basket':
      return <Basket size={24} />;
    default:
      return <Fire size={24} />;
  }
};

export default Home;