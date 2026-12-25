import "./MainBody.css";
import { Button } from "../ui/Button/Button";
import { TaskItem } from "../ui/TaskItem/TaskItem";

const text = {
  all: "The list is empty. Add a task and it will appear here.",
  active: "There are no active tasks.",
  completed: "There are no completed tasks.",
};

export default function MainBody({
  tasks,
  onToggle,
  onDelete,
  onClearCompleted,
  setFilter,
  filter,
  registerToggle,
}) {
  const setEmptyText = () => {
    if (filter === "active") {
      return text.active;
    }
    if (filter === "completed") {
      return text.completed;
    }
    return text.all;
  };
  const emptyText = setEmptyText();
  const isEmpty = tasks.length === 0;
  const hidden = (show) => (isEmpty === show ? "" : "hidden");

  return (
    <main>
      <div
        className={`main__tasks_list ${isEmpty ? "main__tasks_list_empty_state" : ""}`}
        role="status"
        aria-live="polite"
      >
        <div className={`empty_state ${hidden(true)}`}>
          <span>{emptyText}</span>
        </div>
        <ul className={`main__list ${hidden(false)}`}>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              id={task.id}
              text={task.text}
              onToggle={onToggle}
              done={task.done}
              onDelete={onDelete}
              registerToggle={registerToggle}
            />
          ))}
        </ul>
        <div className={`tasks-list-bottom`}>
          <p className="task-list-bottom-left">{tasks.length} items left</p>

          <div className={`task-list-bottom-center `}>
            <Button
              name="sorted"
              text="All"
              onClick={() => setFilter("all")}
              type="button"
              aria-pressed={filter === "all" ? true : false}
              active={filter === "all" ? "active" : ""}
            />
            <Button
              name="sorted"
              text="Active"
              onClick={() => setFilter("active")}
              type="button"
              aria-pressed={filter === "active" ? true : false}
              active={filter === "active" ? "active" : ""}
            />
            <Button
              name="sorted"
              text="Completed"
              onClick={() => setFilter("completed")}
              type="button"
              aria-pressed={filter === "completed" ? true : false}
              active={filter === "completed" ? "active" : ""}
            />
          </div>

          <div className="task-list-right">
            <Button
              name="clear-completed"
              text="Clear Completed"
              type="button"
              onClick={onClearCompleted}
            />
          </div>
        </div>
      </div>

      <div className={`main__sorted-list `}>
        <Button
          name="sorted"
          text="All"
          onClick={() => setFilter("all")}
          type="button"
          aria-pressed={filter === "all" ? true : false}
          active={filter === "all" ? "active" : ""}
        />
        <Button
          name="sorted"
          text="Active"
          onClick={() => setFilter("active")}
          type="button"
          aria-pressed={filter === "active" ? true : false}
          active={filter === "active" ? "active" : ""}
        />
        <Button
          name="sorted"
          text="Completed"
          onClick={() => setFilter("completed")}
          type="button"
          aria-pressed={filter === "completed" ? true : false}
          active={filter === "completed" ? "active" : ""}
        />
      </div>
    </main>
  );
}
