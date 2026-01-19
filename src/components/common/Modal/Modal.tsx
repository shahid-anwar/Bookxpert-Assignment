import "./Modal.css";

export default function Modal({
  isOpen,
  title,
  message,
  children,
  onConfirm,
  onCancel,
  hideFooter = false,
}) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>{title}</h3>

        {message && <p>{message}</p>}
        {children}

        {!hideFooter && (
          <div className="modal-actions">
            <button onClick={onCancel}>Cancel</button>
            <button onClick={onConfirm} className="danger">
              Confirm
            </button>
          </div>
        )}

        {hideFooter && (
          <div className="modal-actions">
            <button onClick={onCancel}>Close</button>
          </div>
        )}
      </div>
    </div>
  );
}
