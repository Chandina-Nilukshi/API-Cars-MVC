const User = require("../models/userModel");

// GET /users
const getAllUsers = (req, res) => {
  const users = User.getAll();      
  res.json(users); 
};                    


// POST /users
const createUser = (req, res) => {
  console.log("POST /users body:", req.body); 
  const newUser = User.addOne({ ...req.body });
  if (!newUser) {
    return res.status(400).json({ message: "Invalid user data" });
  }
  res.status(201).json(newUser);
};



// GET /users/:userId
const getUserById = (req, res) => {
  const user = User.findById(req.params.userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(user);
};


// PUT /users/:userId
const updateUser = (req, res) => {
  const updatedUser = User.updateOneById(req.params.userId, { ...req.body });
  if (!updatedUser) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json(updatedUser);
};


// DELETE /users/:userId
const deleteUser = (req, res) => {
  const deleted = User.deleteOneById(req.params.userId);
  if (!deleted) {
    return res.status(404).json({ message: "User not found" });
  }
  res.json({ message: "User deleted successfully" });
};


module.exports = {
  getAllUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
};

