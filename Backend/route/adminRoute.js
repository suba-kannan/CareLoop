import express from 'express';
import { protect } from '../middleware/auth.js';
import { getMetrics, getUsers, deleteUser } from '../controller/adminController.js';

const router = express.Router();

// Middleware to verify user is admin
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Forbidden. Admin access required.' });
  }
};

router.use(protect);
router.use(adminOnly);

router.get('/metrics', getMetrics);
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);

export default router;
