import { useState, useEffect } from 'react'

const API = 'http://localhost:5000/api/notes'

function App() {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selected, setSelected] = useState(null)
  const [view, setView] = useState('list')
  const [form, setForm] = useState({ title: '', content: '' })

useEffect(() => {
    fetch(API)
      .then(res => res.json())
      .then(data => { setNotes(data); setLoading(false) })
      .catch(() => { setError('Failed to fetch notes'); setLoading(false) })
  }, [] )

  const handleCreate = () => {
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      .then(res => res.json())
      .then(note => { setNotes([...notes, note]); setView('list') })
      .catch(() => setError('Failed to create note'))
  }

  const handleUpdate = () => {
    fetch(`${API}/${selected.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      .then(res => res.json())
      .then(updated => { setNotes(notes.map(n => n.id === updated.id ? updated : n)); setView('list') })
      .catch(() => setError('Failed to update note'))
  }

  const handleDelete = (id) => {
    fetch(`${API}/${id}`, { method: 'DELETE' })
      .then(() => { setNotes(notes.filter(n => n.id !== id)); setView('list') })
      .catch(() => setError('Failed to delete note'))
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p>{error}</p>

  return (
    <div>
      <h1>Notes</h1>
      {view === 'list' && (
        <div>
          <button onClick={() => { setForm({ title: '', content: '' }); setView('create') }}>New Note</button>
          {notes.map(note => (
            <div key={note.id} onClick={() => { setSelected(note); setView('detail') }}>
              <h3>{note.title}</h3>
              <p>{note.content.slice(0, 60)}</p>
            </div>
          ))}
        </div>
      )}
      {view === 'detail' && selected && (
        <div>
          <button onClick={() => setView('list')}>Back</button>
          <h2>{selected.title}</h2>
          <p>{selected.content}</p>
          <p>{selected.createdAt}</p>
          <button onClick={() => { setForm({ title: selected.title, content: selected.content }); setView('edit') }}>Edit</button>
          <button onClick={() => handleDelete(selected.id)}>Delete</button>
        </div>
    )}
      {view === 'create' && (
        <div>
          <button onClick={() => setView('list')}>Back</button>
          <h2>New Note</h2>
          <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Title" />
          <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="Content" />
          <button onClick={handleCreate}>Save</button>
        </div>
      )}
      {view === 'edit' && (
        <div>
          <button onClick={() => setView('list')}>Back</button>
          <h2>Edit Note</h2>
          <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Title" />
          <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} placeholder="Content" />
          <button onClick={handleUpdate}>Update</button>
        </div>)}
    </div>
  )
}

export default App