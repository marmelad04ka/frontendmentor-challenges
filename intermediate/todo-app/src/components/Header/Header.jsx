import "./Header.css";
import { Button } from "../ui/Button/Button";
import { Input } from "../ui/Input/Input";
import { useState } from "react";

export default function Header({ onAdd, onToggleTheme, theme, inputRef }) {
  const [task, setTask] = useState("");
  const handleAddTask = (e) => {
    e.preventDefault();
    if (task === "") {
      return;
    }

    onAdd(task);
    setTask("");
  };

  const createdTaskInput = (e) => {
    setTask(e.target.value);
  };

  return (
    <header>
      <div className="header">
        <div className="header__top">
          <h1>TODO</h1>
          <Button
            icon={theme === "dark" ? "sun" : "moon"}
            name="theme-switcher"
            viewBox="0 0 26 26"
            aria-label={
              theme === "dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            type="button"
            onClick={onToggleTheme}
          />
        </div>

        <div className="header__bottom">
          <form onSubmit={handleAddTask}>
            <Input
              ref={inputRef}
              name="create-task"
              label="Create task"
              placeholder="Create a new todo..."
              item="true"
              onClick={handleAddTask}
              onChange={createdTaskInput}
              task={task}
            />
          </form>
        </div>
      </div>
    </header>
  );
}
