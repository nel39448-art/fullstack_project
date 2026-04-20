import './TaskCard.css';

export type Task = {
  id: string;
  text: string;
  completed: boolean;
};

type TaskCardProps = {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

export default function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  return (
    <li className={`task-card ${task.completed ? 'completed' : ''}`}>
      <div 
        className="task-checkbox-container" 
        onClick={() => onToggle(task.id)}
        role="button"
        tabIndex={0}
      >
        <svg className="task-check-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>
      <span className="task-text">{task.text}</span>
      <button 
        className="task-delete-btn" 
        onClick={() => onDelete(task.id)}
        aria-label="Delete Task"
      >
        <svg className="task-delete-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </li>
  );
}