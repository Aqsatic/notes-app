import "./AIModal.css";

function AIModal({ result, onClose, onUse }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>AI Result</h3>
          <button className="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>

        <div className="modal-body">
          <p>{result}</p>
        </div>

        <div className="modal-footer">
          <button onClick={onUse} className="btn btn-primary">
            Use This Text
          </button>
          <button onClick={onClose} className="btn btn-secondary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default AIModal;
