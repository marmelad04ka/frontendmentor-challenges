import { forwardRef } from "react";
import "./Input.css";
import { Button } from "../Button/Button";

export const Input = forwardRef(function Input(
  { name, label, icon, item, onClick, onChange, task, ...props },
  ref,
) {
  return (
    <div className="input-wrapper">
      {label && (
        <label className="visually-hidden" htmlFor={name}>
          {label}
        </label>
      )}
      {item && (
        <Button
          type="submit"
          name="created-task"
          aria-label="Add task"
          onClick={onClick}
        />
      )}
      <input
        ref={ref}
        id={name}
        name={name}
        className={`input-${name}`}
        onChange={onChange}
        value={task}
        {...props}
      />
    </div>
  );
});
