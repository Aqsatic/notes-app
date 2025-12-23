import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getNoteById, improveWriting, summarizeNote, updateNote } from "../api";
import AIModal from "./AIModal";
import "./NoteForm.css";

function EditNote() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiResult, setAiResult] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    fetchNote();
  }, [id]);

  const fetchNote = async () => {
    try {
      const note = await getNoteById(id);
      setTitle(note.title);
      setContent(note.content);
    } catch (err) {
      setError("Failed to load note");
      console.error(err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      setError("Title and content are required");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await updateNote(id, { title, content });
      navigate("/");
    } catch (err) {
      setError("Failed to update note. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSummarize = async () => {
    if (!content.trim()) {
      setError("Add some content first");
      return;
    }

    try {
      setAiLoading(true);
      setError("");
      const response = await summarizeNote(content);
      setAiResult(response.result);
      setShowAIModal(true);
    } catch (err) {
      setError("Failed to summarize. Check your API key.");
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const handleImprove = async () => {
    if (!content.trim()) {
      setError("Add some content first");
      return;
    }

    try {
      setAiLoading(true);
      setError("");
      const response = await improveWriting(content);
      setAiResult(response.result);
      setShowAIModal(true);
    } catch (err) {
      setError("Failed to improve writing. Check your API key.");
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const handleUseAIResult = () => {
    setContent(aiResult);
    setShowAIModal(false);
  };

  return (
    <div className="note-form-container">
      <h2>Edit Note</h2>

      {error && <div className="error-message">{error}</div>}

      <form onSubmit={handleSubmit} className="note-form">
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter note title"
          />
        </div>

        <div className="form-group">
          <label htmlFor="content">Content:</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter note content"
            rows="10"
          />
        </div>

        <div className="ai-actions">
          <button
            type="button"
            onClick={handleSummarize}
            className="btn btn-ai"
            disabled={aiLoading}
          >
            {aiLoading ? "Processing..." : "AI Summarize Note"}
          </button>
          <button
            type="button"
            onClick={handleImprove}
            className="btn btn-ai"
            disabled={aiLoading}
          >
            {aiLoading ? "Processing..." : "Improve Writing"}
          </button>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>

      {showAIModal && (
        <AIModal
          result={aiResult}
          onClose={() => setShowAIModal(false)}
          onUse={handleUseAIResult}
        />
      )}
    </div>
  );
}

export default EditNote;
