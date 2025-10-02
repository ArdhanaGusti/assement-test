const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

app.use(express.json());

let notes = [];
let nextId = 1;

app.post('/notes', (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  const note = { id: nextId++, title, content };
  notes.push(note);
  res.status(201).json(note);
});

app.get('/notes', (req, res) => {
  res.json(notes);
});

app.get('/notes/:id', (req, res) => {
  const noteId = parseInt(req.params.id);
  const note = notes.find(n => n.id === noteId);
  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  res.json(note);
});

app.put('/notes/:id', (req, res) => {
  const noteId = parseInt(req.params.id);
  const { title, content } = req.body;
  const note = notes.find(n => n.id === noteId);

  if (!note) {
    return res.status(404).json({ error: 'Note not found' });
  }
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }

  note.title = title;
  note.content = content;
  res.json(note);
});

app.delete('/notes/:id', (req, res) => {
  const noteId = parseInt(req.params.id);
  const index = notes.findIndex(n => n.id === noteId);

  if (index === -1) {
    return res.status(404).json({ error: 'Note not found' });
  }

  notes.splice(index, 1);
  res.json({ message: 'Note deleted successfully' });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:3000`);
});
