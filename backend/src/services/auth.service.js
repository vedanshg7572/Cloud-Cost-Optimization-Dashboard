const jwt = require('jsonwebtoken');
const { jwtSecret, jwtExpiresIn } = require('../config/auth');
const bcrypt = require('bcryptjs');

const USERS = [
  { id: 1, email: 'admin@cloudcost.com', passwordHash: bcrypt.hashSync('admin123', 10), name: 'Admin User' }
];

exports.login = async (email, password) => {
  const user = USERS.find(u => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.passwordHash)) {
    const error = new Error('Invalid credentials');
    error.status = 401;
    throw error;
  }
  const token = jwt.sign({ id: user.id, email: user.email }, jwtSecret, { expiresIn: jwtExpiresIn });
  return { token, user: { id: user.id, email: user.email, name: user.name } };
};

exports.getCurrentUser = async (id) => {
  const user = USERS.find(u => u.id === id);
  if (!user) throw new Error('User not found');
  return { id: user.id, email: user.email, name: user.name };
};
