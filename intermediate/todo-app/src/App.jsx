import { useState, useEffect, useMemo, useRef } from "react";

import Header from "./components/Header/Header.jsx";
import MainBody from "./components/MainBody/MainBody.jsx";
import Footer from "./components/Footer/Footer.jsx";
import { loadTasks } from "./utils/utils.js";

function App() {
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState("all");
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });
  const [focusRequest, setFocusRequest] = useState(null);

  const inputRef = useRef(null);
  const toggleRefs = useRef(new Map());

  useEffect(() => {
    if (!focusRequest) return;
    if (focusRequest.type === "input") {
      inputRef.current?.focus();
    } else if (focusRequest.type === "toggle") {
      toggleRefs.current.get(focusRequest.id)?.focus();
    }
    setFocusRequest(null);
  }, [focusRequest]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    setTasks((prev) => [
      { id: crypto.randomUUID(), text, done: false },
      ...prev,
    ]);
  };

  const toggleTask = (id) => {
    const index = visible.findIndex((t) => t.id === id);
    if (index === -1) return;

    const task = visible[index];
    const next = visible[index + 1];
    const prev = visible[index - 1];

    const willDisappear =
      (filter === "active" && !task.done) ||
      (filter === "completed" && task.done);

    if (willDisappear) {
      if (next) {
        setFocusRequest({ type: "toggle", id: next.id });
      } else if (prev) {
        setFocusRequest({ type: "toggle", id: prev.id });
      } else {
        setFocusRequest({ type: "input" });
      }
    }

    setTasks((prevTasks) =>
      prevTasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  };

  const deleteTask = (id) => {
    const index = visible.findIndex((t) => t.id === id);
    if (index === -1) return;

    const next = visible[index + 1];
    const prev = visible[index - 1];

    if (next) {
      setFocusRequest({ type: "toggle", id: next.id });
    } else if (prev) {
      setFocusRequest({ type: "toggle", id: prev.id });
    } else {
      setFocusRequest({ type: "input" });
    }
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.done));
  };

  const visibleTask = () => {
    if (filter === "all") {
      return tasks;
    }
    if (filter === "active") {
      return tasks.filter((task) => !task.done);
    }

    if (filter === "completed") {
      return tasks.filter((task) => task.done);
    }

    return tasks;
  };

  const visible = useMemo(() => visibleTask(), [tasks, filter]);

  useEffect(() => {
    document.documentElement.classList.remove("theme-light", "theme-dark");
    document.documentElement.classList.add(`theme-${theme}`);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };
  return (
    <>
      <Header
        onAdd={addTask}
        onToggleTheme={toggleTheme}
        theme={theme}
        inputRef={inputRef}
      />
      <MainBody
        tasks={visible}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onClearCompleted={clearCompleted}
        setFilter={setFilter}
        filter={filter}
        registerToggle={(id, el) => {
          if (el) toggleRefs.current.set(id, el);
          else toggleRefs.current.delete(id);
        }}
      />
      <Footer />
    </>
  );
}

export default App;
