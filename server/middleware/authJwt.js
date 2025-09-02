const jwt = require('jsonwebtoken');
const config = require('../config/auth.config');

exports.verifyToken = (req, res, next) => {
  let token = req.headers['x-access-token'];
  
  if (!token) {
    return res.status(403).send({ message: "No token provided!" });
  }

  jwt.verify(token, config.secret, (err, decoded) => {
    if (err) {
      return res.status(401).send({ message: "Unauthorized!" });
    }
    req.userId = decoded.id;
    next();
  });
};

exports.isAdmin = (req, res, next) => {
  User.findById(req.userId).then(user => {
    if (user && user.is_admin) {
      next();
      return;
    }
    res.status(403).send({ message: "Require Admin Role!" });
  }).catch(err => {
    res.status(500).send({ message: err.message });
  });
};