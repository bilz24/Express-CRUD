import express from 'express';
const app = express();
const port = 3000;

app.use(express.json());

let users = [];

app.post('/users', (req, res) => {
  const name = req.body.name;
  // if (!name) return res.status(400).send('Name required');

  const user = { id: Date.now().toString(), name };
  users.push(user);
  console.log('POST done:', user);
  res.status(201).json('POST done:');
});

app.put('/users/:id', (req, res) => {
  const id = req.params.id;
  const newName = req.body.name;

  const user = users.find(u => u.id === id);

  if (!user) {
    console.log('PUT failed: User not found with id', id);
    return res.status(404).send('User not found');
  }

  user.name = newName;
  console.log('PUT done: User updated:', user);
  res.json(user);
});

app.delete('/users/:id', (req, res) => {
  const id = req.params.id;
  const lengthBefore = users.length;

  users = users.filter(u => u.id !== id);

  if (users.length === lengthBefore) {
    console.log('DELETE failed: User not found with id', id);
    return res.status(404).send('User not found');
  }

  console.log('DELETE done: User with id', id, 'deleted');
  res.status(204).send();
});

app.get('/users', (req, res) => {
  console.log('GET done: Returning all users');
  res.json(users);
});

app.get('/', (req, res) => {
  res.send('<h1>Welcome to User API</h1><p>Use /users endpoint to POST, GET, PUT, DELETE users</p>');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
