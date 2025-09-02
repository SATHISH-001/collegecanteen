const app = require('./app');
const db = require('./config/db');
const PORT = process.env.PORT || 5000;

// Test DB connection
db.getConnection()
  .then(() => {
    console.log('Connected to MySQL database');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('Database connection failed:', err);
    process.exit(1);
  });