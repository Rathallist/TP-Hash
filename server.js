const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

const users = [
  { name: 'Test User', email: 'test@example.com', password: 'test123' },
  { name: 'Demo User', email: 'demo@example.com', password: 'demo123' }
];

app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email et mot de passe sont requis.' });
  }

  const user = users.find(u => u.email === email.toLowerCase());
  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Adresse e-mail ou mot de passe incorrect.' });
  }

  return res.json({ name: user.name, email: user.email });
});

app.post('/register', (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Nom, email et mot de passe sont requis.' });
  }

  if (users.some(u => u.email === email.toLowerCase())) {
    return res.status(409).json({ message: 'Cette adresse e-mail est déjà utilisée.' });
  }

  if (users.some(u => u.name.toLowerCase() === name.toLowerCase())) {
    return res.status(409).json({ message: 'Ce nom est déjà utilisé.' });
  }

  const newUser = {
    name,
    email: email.toLowerCase(),
    password
  };
  users.push(newUser);

  return res.status(201).json({ message: 'Inscription réussie.' });
});

app.post('/logout', (req, res) => {
  return res.json({ message: 'Déconnexion réussie.' });
});

app.listen(port, () => {
  console.log(`Serveur en écoute sur le port ${port}`);
});
