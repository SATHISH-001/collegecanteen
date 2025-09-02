import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Container from 'react-bootstrap/Container';
import { AuthContext } from '../../context/AuthContext';
import './RegisterForm.css';

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    studentId: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setIsLoading(true);

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match! Please check again.');
      setIsLoading(false);
      return;
    }

    try {
      await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        studentId: formData.studentId
      });
      
      // On successful registration
      setSuccess(`Welcome to Campus Munchies, ${formData.name}! Your meal pass is ready.`);
      
      // Clear form
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        studentId: ''
      });

      // Redirect to login after 3 seconds
      setTimeout(() => {
        navigate('/login', {
          state: { 
            registrationSuccess: true,
            registeredEmail: formData.email 
          }
        });
      }, 3000);

    } catch (err) {
      // Handle different error cases
      if (err.response?.data?.message?.includes('email')) {
        setError('This email is already registered. Try logging in or use a different email.');
      } else if (err.response?.data?.message?.includes('studentId')) {
        setError('This student ID is already registered. Contact support if this is an error.');
      } else {
        setError('Registration failed. Our chefs are working on it. Please try again later.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
      <div className="register-container w-100" style={{ maxWidth: '500px' }}>
        <Form onSubmit={handleSubmit} className="border p-4 rounded-3 shadow-sm bg-white">
          <div className="text-center mb-4">
            <h2 className="text-primary">
              <i className="bi bi-egg-fried me-2"></i>
              Campus Munchies Registration
            </h2>
            <p className="text-muted">Get your meal pass and start feasting!</p>
          </div>
          
          {error && (
            <Alert variant="danger" className="text-center">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              {error}
            </Alert>
          )}

          {success ? (
            <Alert variant="success" className="text-center">
              <i className="bi bi-check-circle-fill me-2"></i>
              {success}
              <div className="mt-2">
                <div className="spinner-border spinner-border-sm text-success" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <span className="ms-2">Redirecting to login...</span>
              </div>
            </Alert>
          ) : (
            <>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Full Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="py-2"
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="e.g. hungry@student.edu"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="py-2"
                />
                <Form.Text className="text-muted">
                  We'll send your meal vouchers here
                </Form.Text>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formStudentId">
                <Form.Label>Student ID</Form.Label>
                <Form.Control
                  type="text"
                  name="studentId"
                  placeholder="Your university ID"
                  value={formData.studentId}
                  onChange={handleChange}
                  required
                  className="py-2"
                />
                <Form.Text className="text-muted">
                  Required for student discounts
                </Form.Text>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formPassword">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Your secret recipe"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength="6"
                  className="py-2"
                />
                <Form.Text className="text-muted">
                  At least 6 characters (like a good meal)
                </Form.Text>
              </Form.Group>

              <Form.Group className="mb-3" controlId="formConfirmPassword">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  name="confirmPassword"
                  placeholder="Repeat your secret recipe"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                  className="py-2"
                />
              </Form.Group>

              <div className="d-grid mb-3">
                <Button 
                  variant="success" 
                  type="submit" 
                  size="lg"
                  disabled={isLoading}
                  className="fw-bold text-white"
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Preparing your account...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-ticket-perforated me-2"></i> Get Your Meal Pass
                    </>
                  )}
                </Button>
              </div>
            </>
          )}

          <div className="text-center mt-3">
            <p className="mb-1">
              Already have an account?{' '}
              <Link to="/login" className="text-decoration-none fw-bold text-primary">
                Come eat with us
              </Link>
            </p>
            <p className="mb-0 text-muted">
              <small>By registering, you agree to our <Link to="/terms" className="text-decoration-none">Dining Terms</Link></small>
            </p>
          </div>
        </Form>

        {!success && (
          <div className="text-center mt-4">
            <div className="d-inline-block p-2 bg-light rounded">
              <i className="bi bi-emoji-smile text-warning me-2"></i>
              <span className="text-muted">Student discounts available!</span>
            </div>
          </div>
        )}
      </div>
    </Container>
  );
};

export default RegisterForm;