const { users } = require('../models/data');

const registerUser = (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  if (users.some((user) => user.email === email)) {
    return res.status(409).json({ error: 'Email already registered' });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    password,
    role: role || 'candidate'
  };

  users.push(newUser);
  res.status(201).json({ message: 'User registered', user: { id: newUser.id, name, email, role: newUser.role } });
};

const loginUser = (req, res) => {
  const { email, password } = req.body;
  const user = users.find((item) => item.email === email && item.password === password);

  if (!user) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  res.json({ message: 'Login successful', user: { id: user.id, name: user.name, email: user.email, role: user.role } });
};

const getProfile = (req, res) => {
  const userId = Number(req.query.userId);
  const user = users.find((item) => item.id === userId);

  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }

  res.json({ id: user.id, name: user.name, email: user.email, role: user.role });
};

module.exports = { registerUser, loginUser, getProfile };
