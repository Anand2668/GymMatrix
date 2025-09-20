import jwt from 'jsonwebtoken';

const memberAuth = async (req, res, next) => {
  try {
    const token = req.cookies.memberToken;
    
    if (!token) {
      return res.status(401).json({ error: 'Authentication required' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SecretKey);
    req.member = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

export default memberAuth; 