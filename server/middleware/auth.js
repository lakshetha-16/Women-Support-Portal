import jwt from 'jsonwebtoken';
export default function requireAdmin(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]; // "Bearer <token>"
  try {
    const user = jwt.verify(token, process.env.JWT_SECRET);
    if (user.role !== 'admin') return res.status(403).json({ message: 'Admins only' });
    next();
  } catch {
    res.status(401).json({ message: 'Please log in again' });
  }
}
