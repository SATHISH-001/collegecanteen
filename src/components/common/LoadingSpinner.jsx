import Spinner from 'react-bootstrap/Spinner';

const LoadingSpinner = ({ size = 'md' }) => {
  const spinnerSize = size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : undefined;

  return (
    <div className="d-flex justify-content-center align-items-center my-5">
      <Spinner 
        animation="border" 
        role="status"
        size={spinnerSize}
      >
        <span className="visually-hidden">Loading...</span>
      </Spinner>
    </div>
  );
};

export default LoadingSpinner;