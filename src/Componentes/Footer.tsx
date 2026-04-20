import './Footer.css';

type FooterProps = {
  totalTasks: number;
  completedTasks: number;
};

export default function Footer({ totalTasks, completedTasks }: FooterProps) {
  return (
    <footer className="task-footer">
      <span className="task-counter">
        {completedTasks} / {totalTasks} completed
      </span>
      {totalTasks === 0 ? null : (
        <span className="task-progress">
          {Math.round((completedTasks / totalTasks) * 100)}%
        </span>
      )}
    </footer>
  );
}
