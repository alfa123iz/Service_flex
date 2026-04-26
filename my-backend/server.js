const express = require('express');
const { connectToDB, getDB } = require('./db');
const { ObjectId } = require('mongodb'); // for working with ObjectId

const app = express();
app.use(express.json()); // parse JSON body

// Connect to DB before starting server
async function startServer() {
  await connectToDB();
  app.listen(3000, () => console.log('Server running on port 3000'));
}
startServer();

// ---------- Routes ----------
// GET all users
app.get('/users', async (req, res) => {
  try {
    const db = getDB();
    const users = await db.collection('users').find({}).toArray();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single user by ID
app.get('/users/:id', async (req, res) => {
  try {
    const db = getDB();
    const id = req.params.id;
    const user = await db.collection('users').findOne({ _id: new ObjectId(id) });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new user
app.post('/users', async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: 'name and email are required' });
    }
    const db = getDB();
    const result = await db.collection('users').insertOne({ name, email, createdAt: new Date() });
    const newUser = await db.collection('users').findOne({ _id: result.insertedId });
    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update user
app.put('/users/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const { name, email } = req.body;
    const db = getDB();
    const result = await db.collection('users').updateOne(
      { _id: new ObjectId(id) },
      { $set: { name, email, updatedAt: new Date() } }
    );
    if (result.matchedCount === 0) return res.status(404).json({ error: 'User not found' });
    const updatedUser = await db.collection('users').findOne({ _id: new ObjectId(id) });
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE user
app.delete('/users/:id', async (req, res) => {
  try {
    const id = req.params.id;
    const db = getDB();
    const result = await db.collection('users').deleteOne({ _id: new ObjectId(id) });
    if (result.deletedCount === 0) return res.status(404).json({ error: 'User not found' });
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});