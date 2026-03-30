const express = require('express'); 
const app = express();

app.use(express.json());
const notes = [];

app.get('/', (req, res) => {
  res.json({ status: 'Server running on port 3000', notesCount: notes.length });
});

app.get('/notes', (req, res) => {
  res.json(notes);
});


app.post('/notes', (req, res) => {
  const newNote = { id: Date.now(), ...req.body, createdAt: new Date().toISOString() };
  notes.push(newNote);
  res.status(201).json({ message: "note created", note: newNote });
});

app.patch('/notes/:id', (req, res) => {
  const index = req.params.id;
  const des = req.body.description;
  notes[index].description = des;
  res.status(200).json(
    { message: "note updated", note: notes[index] }
  );
});

module.exports = app;
