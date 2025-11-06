const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require('../controllers/userControllers');

// GET all users
router.get('/', getAllUsers);

// POST a new user
router.post('/', createUser);

// GET user by ID
router.get('/:userId', getUserById);

// PUT user by ID
router.put('/:userId', updateUser);

// DELETE user by ID
router.delete('/:userId', deleteUser);

module.exports = router;
