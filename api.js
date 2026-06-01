// server/api.js

// In-memory data stores
const users = [];
const products = [];
const orders = [];

// Helper function to generate IDs
const generateId = () => Math.random().toString(36).substring(2, 9);

// Helper function to validate admin
const isAdmin = (userId) => {
  const user = users.find(u => u.id === userId);
  return user && user.role === 'admin';
};

// Product handlers
const getProducts = (req, res) => {
  res.json(products);
};

const getProductById = (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  res.json(product);
};

const createProduct = (req, res) => {
  if (!isAdmin(req.userId)) {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const { name, description, price, stock, images } = req.body;
  if (!name || !description || price === undefined || stock === undefined) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const newProduct = {
    id: generateId(),
    name,
    description,
    price: Number(price),
    stock: Number(stock),
    images: Array.isArray(images) ? images : [],
    createdAt: new Date().toISOString()
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
};

const updateProduct = (req, res) => {
  if (!isAdmin(req.userId)) {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const productIndex = products.findIndex(p => p.id === req.params.id);
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const updatedProduct = {
    ...products[productIndex],
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  products[productIndex] = updatedProduct;
  res.json(updatedProduct);
};

const deleteProduct = (req, res) => {
  if (!isAdmin(req.userId)) {
    return res.status(403).json({ error: 'Admin access required' });
  }

  const productIndex = products.findIndex(p => p.id === req.params.id);
  if (productIndex === -1) {
    return res.status(404).json({ error: 'Product not found' });
  }

  products.splice(productIndex, 1);
  res.status(204).end();
};

// Auth handlers
const signup = (req, res) => {
  const { email, password, role = 'user' } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ error: 'Email already exists' });
  }

  const newUser = {
    id: generateId(),
    email,
    password, // Note: In a real app, you should hash the password
    role,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  res.status(201).json({ id: newUser.id, email: newUser.email, role: newUser.role });
};

const login = (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  res.json({ id: user.id, email: user.email, role: user.role });
};

// Order handlers
const getOrders = (req, res) => {
  if (!isAdmin(req.userId)) {
    return res.status(403).json({ error: 'Admin access required' });
  }

  res.json(orders);
};

const createOrder = (req, res) => {
  const { items } = req.body;
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Items array is required and must not be empty' });
  }

  const user = users.find(u => u.id === req.userId);
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  const newOrder = {
    id: generateId(),
    userId: req.userId,
    items,
    total: items.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    status: 'pending',
    createdAt: new Date().toISOString()
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
};

// Export all handlers
module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  signup,
  login,
  getOrders,
  createOrder
};