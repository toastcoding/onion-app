import { useState, useEffect } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";

interface Task {
  id: number;
  text: string;
  done: boolean;
}

export default function TodoList() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) as Task[] : [];
  });
  const [newTask, setNewTask] = useState<string>("");
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (newTask.trim() === "") return;

    if (editingId) {
      setTasks(tasks.map(task =>
        task.id === editingId ? { ...task, text: newTask } : task
      ));
      setEditingId(null);
    } else {
      const task: Task = { id: Date.now(), text: newTask, done: false };
      setTasks([...tasks, task]);
    }

    setNewTask("");
  };

  const toggleDone = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNewTask(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") addTask();
  };

  const todoTasks = tasks.filter(task => !task.done);
  const doneTasks = tasks.filter(task => task.done);

  return (
    <div style={{ maxWidth: 400, margin: "50px", textAlign: "left" }}>
      <h2>체크리스트</h2>

      {/* 입력창 + 추가 버튼 */}
      <div
        style={{
          marginBottom: 20,
          display: "flex",
          gap: "4px",
          alignItems: "center",
        }}
      >
        <input
          value={newTask}
          onChange={handleInputChange}
          placeholder="할 일을 입력하세요"
          onKeyDown={handleKeyDown}
          style={{ flex: 1, padding: "6px 8px" }}
        />
        <button onClick={addTask} style={{ padding: "6px 12px" }}>
          추가
        </button>
      </div>

      {/* 할 일 목록 */}
      {todoTasks.length > 0 && <h3>할 일</h3>}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {todoTasks.map((task) => (
          <li
            key={task.id}
            style={{
              margin: "8px 0",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleDone(task.id)}
            />
            {editingId === task.id ? (
              <input
                value={task.text}
                autoFocus
                onChange={(e) =>
                  setTasks(tasks.map((t) =>
                    t.id === task.id ? { ...t, text: e.target.value } : t
                  ))
                }
                onBlur={() => setEditingId(null)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") setEditingId(null);
                }}
                style={{ flex: 1 }}
              />
            ) : (
              <span style={{ flex: 1 }}>{task.text}</span>
            )}
            <button onClick={() => setEditingId(task.id)}>수정</button>
            <button onClick={() => deleteTask(task.id)}>삭제</button>
          </li>
        ))}
      </ul>

      {/* 완료한 항목 */}
      {doneTasks.length > 0 && (
        <>
          <h3>완료한 항목</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {doneTasks.map((task) => (
              <li
                key={task.id}
                style={{
                  margin: "8px 0",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleDone(task.id)}
                />
                <span
                  style={{
                    textDecoration: "line-through",
                    color: "gray",
                    fontStyle: "italic",
                    flex: 1,
                  }}
                >
                  {task.text}
                </span>
                <button onClick={() => deleteTask(task.id)}>삭제</button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
