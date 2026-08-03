// Incomplete submission: registration/login implemented, but ran out of
// time before implementing the posts resource or any route protection.
const express = require('express');
const bcrypt = require('bcryptjs');
const app = express();
app.use(express.json());

const users = [
  { id: 1, username: 'admin', passwordHash: bcrypt.hashSync('password123', 8) }
];

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.post('/api/auth/register', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: 'username and password are required' });
  }
  users.push({ id: users.length + 1, username, passwordHash: bcrypt.hashSync(password, 8) });
  res.status(201).json({ username });
});

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body || {};
  const user = users.find(u => u.username === username);
  if (!user || !password || !bcrypt.compareSync(password, user.passwordHash)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  // TODO: issue a real JWT — ran out of time.
  res.json({ message: 'logged in' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
