const jwt = require('jsonwebtoken');
const User = require('../model/User');

const authenticateToken = async (req, res, next) => {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res.status(401).json({
        message: 'Access token is required'
      });
    }
    const decoded = jwt.verify(token, "pkv");
    const user = await User.findById(decoded.id);
    if (!user) {
      return res.status(401).json({
        message: 'Invalid token'
      });
    }
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      message: 'Invalid token'
    });
  }
};

module.exports = authenticateToken;