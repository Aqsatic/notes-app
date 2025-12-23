import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteNote, getAllNotes } from "../api";
import "./NotesList.css";

function NotesList() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const data = await getAllNotes();
      setNotes(data);
      setError("");
    } catch (err) {
      setError("Failed to load notes. Make sure the backend is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      try {
        await deleteNote(id);
        setNotes(notes.filter((note) => note._id !== id));
      } catch (err) {
        setError("Failed to delete note");
        console.error(err);
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading notes...</div>;
  }

  return (
    <div className="notes-list">
      <h2>All Notes</h2>

      {error && <div className="error-message">{error}</div>}

      {notes.length === 0 ? (
        <div className="no-notes">
          <p>No notes yet. Create your first note!</p>
          <Link to="/create" className="btn btn-primary">
            Create Note
          </Link>
        </div>
      ) : (
        <div className="notes-grid">
          {notes.map((note) => (
            <div key={note._id} className="note-card">
              <h3>{note.title}</h3>
              <p className="note-preview">
                {note.content.substring(0, 100)}
                {note.content.length > 100 && "..."}
              </p>
              <div className="note-date">
                {new Date(note.updatedAt).toLocaleDateString()}
              </div>
              <div className="note-actions">
                <Link to={`/edit/${note._id}`} className="btn btn-edit">
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(note._id)}
                  className="btn btn-delete"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default NotesList;
