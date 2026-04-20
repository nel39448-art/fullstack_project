import './EmptyState.css';

export default function EmptyState() {
  return (
    <div className="empty-state">
      <div className="empty-icon">📝</div>
      <p className="empty-title">All caught up!</p>
      <p className="empty-subtitle">You have no tasks remaining.</p>
    </div>
  );
}
