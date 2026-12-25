import "./TaskItem.css";
import { Button } from "../Button/Button";

export function TaskItem({
  id,
  text,
  onToggle,
  done,
  onDelete,
  registerToggle,
}) {
  const doneTaskClass = done ? "done-task" : "";
  return (
    <li>
      <div className="todo-item">
        <div className="todo-item-left">
          <input
            type="checkbox"
            className="visually-hidden"
            checked={done}
            id={id}
            onChange={() => onToggle(id)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onToggle(id);
              }
            }}
            ref={(el) => registerToggle?.(id, el)}
          />
          <label htmlFor={id} className="checkbox-visual">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 10 10"
              aria-hidden="true"
              focusable="false"
              className={done ? "" : "hidden"}
            >
              <path
                fill="currentColor"
                stroke="currentColor"
                strokeWidth="2"
                d="M1 4.304L3.696 7l6-6"
              />
            </svg>
          </label>
        </div>
        <div className="todo-item-center">
          <label htmlFor={id} className={`todo-text ${doneTaskClass}`}>
            {text}
          </label>
        </div>
        <div className="todo-item-right">
          <Button
            icon="delete"
            name="delete-task"
            viewBox="0 0 18 18"
            aria-label="Delete"
            type="button"
            onClick={() => onDelete(id)}
          />
        </div>
      </div>
    </li>
  );
}
