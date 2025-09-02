import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
  Tab,
  Tabs,
  Table,
  Modal,
  Alert,
  Badge,
  Spinner
} from "react-bootstrap";
import {
  Pencil,
  Trash,
  Plus,
  Image as ImageIcon,
  StarFill,
  Clock
} from "react-bootstrap-icons";
import "./ManageHome.css";

const ManageHome = () => {
  const [activeTab, setActiveTab] = useState("banners");
  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: "", type: "success" });

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      setLoading(true);
      let endpoint = "";
      
      switch(activeTab) {
        case "banners":
          endpoint = "/api/content/banners";
          break;
        case "categories":
          endpoint = "/api/content/categories";
          break;
        case "food-items":
          endpoint = "/api/content/food-items";
          break;
        default:
          endpoint = "/api/content/banners";
      }
      
      const response = await fetch(endpoint);
      const data = await response.json();
      
      if (activeTab === "banners") setBanners(data);
      else if (activeTab === "categories") setCategories(data);
      else if (activeTab === "food-items") setFoodItems(data);
      
      setLoading(false);
    } catch (error) {
      console.error("Error fetching data:", error);
      setLoading(false);
      showAlert("Error fetching data", "danger");
    }
  };

  const showAlert = (message, type = "success") => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: "", type: "success" }), 3000);
  };

  const handleShowModal = (item = null) => {
    setEditingItem(item);
    
    if (item) {
      setFormData(item);
    } else {
      setFormData({
        title: "",
        subtitle: "",
        button_text: "Order Now",
        button_link: "/menu",
        is_active: true
      });
    }
    
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({});
    setImageFile(null);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleImageChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const formDataToSend = new FormData();
      
      // Append all form fields
      Object.keys(formData).forEach(key => {
        formDataToSend.append(key, formData[key]);
      });
      
      // Append image if selected
      if (imageFile) {
        formDataToSend.append("image", imageFile);
      }
      
      let url = "/api/content/";
      let method = "POST";
      
      if (editingItem) {
        url += `${activeTab}/${editingItem.id}`;
        method = "PUT";
      } else {
        url += activeTab;
      }
      
      const response = await fetch(url, {
        method,
        body: formDataToSend
      });
      
      if (response.ok) {
        showAlert(editingItem ? "Item updated successfully" : "Item created successfully");
        handleCloseModal();
        fetchData();
      } else {
        throw new Error("Failed to save item");
      }
    } catch (error) {
      console.error("Error saving item:", error);
      showAlert("Error saving item", "danger");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    
    try {
      const response = await fetch(`/api/content/${activeTab}/${id}`, {
        method: "DELETE"
      });
      
      if (response.ok) {
        showAlert("Item deleted successfully");
        fetchData();
      } else {
        throw new Error("Failed to delete item");
      }
    } catch (error) {
      console.error("Error deleting item:", error);
      showAlert("Error deleting item", "danger");
    }
  };

  const renderBannersTable = () => (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Image</th>
          <th>Title</th>
          <th>Subtitle</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {banners.map(banner => (
          <tr key={banner.id}>
            <td>
              <img 
                src={banner.image_url} 
                alt={banner.title} 
                style={{ width: "100px", height: "60px", objectFit: "cover" }} 
              />
            </td>
            <td>{banner.title}</td>
            <td>{banner.subtitle}</td>
            <td>
              <Badge bg={banner.is_active ? "success" : "secondary"}>
                {banner.is_active ? "Active" : "Inactive"}
              </Badge>
            </td>
            <td>
              <Button variant="outline-primary" size="sm" onClick={() => handleShowModal(banner)}>
                <Pencil />
              </Button>{' '}
              <Button variant="outline-danger" size="sm" onClick={() => handleDelete(banner.id)}>
                <Trash />
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

  const renderCategoriesTable = () => (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Name</th>
          <th>Icon</th>
          <th>Item Count</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {categories.map(category => (
          <tr key={category.id}>
            <td>{category.name}</td>
            <td>{category.icon_name}</td>
            <td>{category.item_count}</td>
            <td>
              <Badge bg={category.is_active ? "success" : "secondary"}>
                {category.is_active ? "Active" : "Inactive"}
              </Badge>
            </td>
            <td>
              <Button variant="outline-primary" size="sm" onClick={() => handleShowModal(category)}>
                <Pencil />
              </Button>{' '}
              <Button variant="outline-danger" size="sm" onClick={() => handleDelete(category.id)}>
                <Trash />
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

  const renderFoodItemsTable = () => (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Image</th>
          <th>Name</th>
          <th>Price</th>
          <th>Rating</th>
          <th>Prep Time</th>
          <th>Category</th>
          <th>Featured</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {foodItems.map(item => (
          <tr key={item.id}>
            <td>
              {item.image_url && (
                <img 
                  src={item.image_url} 
                  alt={item.name} 
                  style={{ width: "60px", height: "60px", objectFit: "cover" }} 
                />
              )}
            </td>
            <td>{item.name}</td>
            <td>${item.price}</td>
            <td>
              <StarFill className="text-warning me-1" />
              {item.rating}
            </td>
            <td>
              <Clock className="me-1" />
              {item.prep_time} min
            </td>
            <td>{item.category_name}</td>
            <td>
              <Badge bg={item.is_featured ? "warning" : "secondary"}>
                {item.is_featured ? "Yes" : "No"}
              </Badge>
            </td>
            <td>
              <Badge bg={item.is_active ? "success" : "secondary"}>
                {item.is_active ? "Active" : "Inactive"}
              </Badge>
            </td>
            <td>
              <Button variant="outline-primary" size="sm" onClick={() => handleShowModal(item)}>
                <Pencil />
              </Button>{' '}
              <Button variant="outline-danger" size="sm" onClick={() => handleDelete(item.id)}>
                <Trash />
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );

  const renderBannerForm = () => (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Title</Form.Label>
        <Form.Control
          type="text"
          name="title"
          value={formData.title || ""}
          onChange={handleInputChange}
          required
        />
      </Form.Group>
      
      <Form.Group className="mb-3">
        <Form.Label>Subtitle</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          name="subtitle"
          value={formData.subtitle || ""}
          onChange={handleInputChange}
          required
        />
      </Form.Group>
      
      <Form.Group className="mb-3">
        <Form.Label>Button Text</Form.Label>
        <Form.Control
          type="text"
          name="button_text"
          value={formData.button_text || "Order Now"}
          onChange={handleInputChange}
        />
      </Form.Group>
      
      <Form.Group className="mb-3">
        <Form.Label>Button Link</Form.Label>
        <Form.Control
          type="text"
          name="button_link"
          value={formData.button_link || "/menu"}
          onChange={handleInputChange}
        />
      </Form.Group>
      
      <Form.Group className="mb-3">
        <Form.Label>
          {editingItem ? "Replace Image" : "Upload Image"}
        </Form.Label>
        <Form.Control
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          required={!editingItem}
        />
      </Form.Group>
      
      <Form.Check
        type="checkbox"
        label="Active"
        name="is_active"
        checked={formData.is_active !== undefined ? formData.is_active : true}
        onChange={handleInputChange}
        className="mb-3"
      />
      
      <Button variant="primary" type="submit">
        {editingItem ? "Update Banner" : "Create Banner"}
      </Button>
    </Form>
  );

  const renderCategoryForm = () => (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Name</Form.Label>
        <Form.Control
          type="text"
          name="name"
          value={formData.name || ""}
          onChange={handleInputChange}
          required
        />
      </Form.Group>
      
      <Form.Group className="mb-3">
        <Form.Label>Icon Name</Form.Label>
        <Form.Select
          name="icon_name"
          value={formData.icon_name || "Basket"}
          onChange={handleInputChange}
        >
          <option value="Fire">Fire</option>
          <option value="CupHot">CupHot</option>
          <option value="Basket">Basket</option>
          <option value="Star">Star</option>
          <option value="Clock">Clock</option>
        </Form.Select>
      </Form.Group>
      
      <Form.Group className="mb-3">
        <Form.Label>Item Count</Form.Label>
        <Form.Control
          type="number"
          name="item_count"
          value={formData.item_count || 0}
          onChange={handleInputChange}
          min="0"
        />
      </Form.Group>
      
      <Form.Check
        type="checkbox"
        label="Active"
        name="is_active"
        checked={formData.is_active !== undefined ? formData.is_active : true}
        onChange={handleInputChange}
        className="mb-3"
      />
      
      <Button variant="primary" type="submit">
        {editingItem ? "Update Category" : "Create Category"}
      </Button>
    </Form>
  );

  const renderFoodItemForm = () => {
    // Fetch categories for dropdown if not already loaded
    useEffect(() => {
      if (activeTab === "food-items" && categories.length === 0) {
        fetch("/api/content/categories")
          .then(res => res.json())
          .then(data => setCategories(data))
          .catch(err => console.error("Error fetching categories:", err));
      }
    }, [activeTab]);
    
    return (
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            name="name"
            value={formData.name || ""}
            onChange={handleInputChange}
            required
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="description"
            value={formData.description || ""}
            onChange={handleInputChange}
            required
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            step="0.01"
            min="0"
            name="price"
            value={formData.price || ""}
            onChange={handleInputChange}
            required
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Rating</Form.Label>
          <Form.Control
            type="number"
            step="0.1"
            min="0"
            max="5"
            name="rating"
            value={formData.rating || 0}
            onChange={handleInputChange}
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Preparation Time (minutes)</Form.Label>
          <Form.Control
            type="number"
            min="1"
            name="prep_time"
            value={formData.prep_time || 15}
            onChange={handleInputChange}
          />
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>Category</Form.Label>
          <Form.Select
            name="category_id"
            value={formData.category_id || ""}
            onChange={handleInputChange}
            required
          >
            <option value="">Select a category</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Form.Select>
        </Form.Group>
        
        <Form.Group className="mb-3">
          <Form.Label>
            {editingItem ? "Replace Image" : "Upload Image"}
          </Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            required={!editingItem}
          />
        </Form.Group>
        
        <Form.Check
          type="checkbox"
          label="Featured"
          name="is_featured"
          checked={formData.is_featured || false}
          onChange={handleInputChange}
          className="mb-3"
        />
        
        <Form.Check
          type="checkbox"
          label="Active"
          name="is_active"
          checked={formData.is_active !== undefined ? formData.is_active : true}
          onChange={handleInputChange}
          className="mb-3"
        />
        
        <Button variant="primary" type="submit">
          {editingItem ? "Update Food Item" : "Create Food Item"}
        </Button>
      </Form>
    );
  };

  const renderModalContent = () => {
    switch(activeTab) {
      case "banners":
        return renderBannerForm();
      case "categories":
        return renderCategoryForm();
      case "food-items":
        return renderFoodItemForm();
      default:
        return null;
    }
  };

  const renderModalTitle = () => {
    const action = editingItem ? "Edit" : "Add New";
    let itemType = "";
    
    switch(activeTab) {
      case "banners":
        itemType = "Banner";
        break;
      case "categories":
        itemType = "Category";
        break;
      case "food-items":
        itemType = "Food Item";
        break;
      default:
        itemType = "Item";
    }
    
    return `${action} ${itemType}`;
  };

  return (
    <Container className="manage-home-container">
      <Row>
        <Col>
          <h1 className="my-4">Manage Home Page Content</h1>
          
          {alert.show && (
            <Alert variant={alert.type} dismissible onClose={() => setAlert({ show: false, message: "", type: "success" })}>
              {alert.message}
            </Alert>
          )}
          
          <Card>
            <Card.Header>
              <Tabs
                activeKey={activeTab}
                onSelect={(tab) => setActiveTab(tab)}
                className="mb-0"
              >
                <Tab eventKey="banners" title="Banners">
                  <Button 
                    variant="primary" 
                    size="sm" 
                    className="mt-3"
                    onClick={() => handleShowModal()}
                  >
                    <Plus className="me-1" /> Add New Banner
                  </Button>
                </Tab>
                <Tab eventKey="categories" title="Categories">
                  <Button 
                    variant="primary" 
                    size="sm" 
                    className="mt-3"
                    onClick={() => handleShowModal()}
                  >
                    <Plus className="me-1" /> Add New Category
                  </Button>
                </Tab>
                <Tab eventKey="food-items" title="Food Items">
                  <Button 
                    variant="primary" 
                    size="sm" 
                    className="mt-3"
                    onClick={() => handleShowModal()}
                  >
                    <Plus className="me-1" /> Add New Food Item
                  </Button>
                </Tab>
              </Tabs>
            </Card.Header>
            <Card.Body>
              {loading ? (
                <div className="text-center py-5">
                  <Spinner animation="border" variant="primary" />
                  <p className="mt-2">Loading...</p>
                </div>
              ) : (
                <>
                  {activeTab === "banners" && renderBannersTable()}
                  {activeTab === "categories" && renderCategoriesTable()}
                  {activeTab === "food-items" && renderFoodItemsTable()}
                </>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
      
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{renderModalTitle()}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {renderModalContent()}
        </Modal.Body>
      </Modal>
    </Container>
  );
};

export default ManageHome;