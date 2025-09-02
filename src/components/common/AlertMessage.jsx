import Alert from 'react-bootstrap/Alert';

const AlertMessage = ({ variant, message, onClose, dismissible = true }) => {
  return (
    <Alert 
      variant={variant} 
      onClose={onClose} 
      dismissible={dismissible}
      className="mt-3"
    >
      {message}
    </Alert>
  );
};

AlertMessage.defaultProps = {
  variant: 'info',
};

export default AlertMessage;