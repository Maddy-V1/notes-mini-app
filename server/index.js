const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let notes = []
let nextId = 1;

app.get('/api/notes', (req, res) => {
    res.status(200).json(notes);
})

app.get('/api/notes/:id', (req, res) => {
    const id = Number(req.params.id);
    const note = notes.find(note => note.id === id );
    if (note) {
        res.status(200).json(note);
    } else {
        res.status(404).json({error: 'Note no found'})
    }
});

app.delete('/api/notes/:id', (req, res) => {
    const id = Number(req.params.id);
    notes = notes.filter(note => note.id !== id)
    res.status(204).end();
})

app.post('/api/notes', (req, res) => {
    const { title, content } = req.body;
    if (!title || !content) return res.status(400).json({ error: 'Missing fields' });
    const note = {
        id: nextId++,
         title: title,
         content: content,
         createdAt: new Date().toISOString().split('T')[0]
    }
    notes.push(note);
    res.status(201).json(note);
})

app.put('/api/notes/:id', (req, res) => {
    const id = Number(req.params.id);
    const note = notes.find(note => note.id === id);
    if (!note) return res.status(404).json({ error: 'Note not found' });
    note.title = req.body.title || note.title;
    note.content = req.body.content || note.content;
    res.status(200).json(note);
})

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
