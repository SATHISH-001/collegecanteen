// server/config/auth.config.js
require('dotenv').config();

module.exports = {
  secret: process.env.JWT_SECRET || "e7c2cd23accb18ccbb92631820f765d728b9d04d7b57972e586cba76ea9d86a06f6bd2db1770f2ebf7f747caca208cf1c60c80a88764a6bc96a8487313aec6e",
  jwtExpiration: 86400, // 24 hours in seconds
  jwtRefreshExpiration: 604800, // 7 days in seconds
};