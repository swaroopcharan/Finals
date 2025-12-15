import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask, completeTask, deleteTask, clearCompleted } from "../redux/todoSlice";

export default function ReduxTodo() {
  const dispatch = useDispatch();
  const { tasks, completed } = useSelector((state) => state.todo);

  const [taskText, setTaskText] = useState("");
  const [checkedMap, setCheckedMap] = useState({}); // id -> true/false
  const [error, setError] = useState("");

  const activeCount = tasks.length;
  const completedCount = completed.length;

  const canAdd = useMemo(() => taskText.trim().length >= 2, [taskText]);

  const handleAdd = (e) => {
    e.preventDefault();
    setError("");

    if (!canAdd) {
      setError("Task must be at least 2 characters.");
      return;
    }

    dispatch(addTask(taskText));
    setTaskText("");
  };

  const toggleCheck = (id) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleComplete = (id) => {
    if (!checkedMap[id]) return; // must be checked to complete
    dispatch(completeTask(id));
    setCheckedMap((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  return (
    <div className="row g-4">
      <div className="col-12">
        <h2 className="h4 fw-bold">Redux Example: To-Do App</h2>
        <p className="text-muted mb-0">
          Add tasks, delete tasks, and mark tasks as completed using Redux global state.
        </p>
      </div>

      <div className="col-12 col-lg-6">
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h3 className="h6 fw-bold mb-0">Active Tasks</h3>
              <span className="badge text-bg-primary">{activeCount}</span>
            </div>

            <form onSubmit={handleAdd} className="d-flex gap-2 mb-3">
              <input
                className="form-control"
                placeholder="Enter a new task..."
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
              />
              <button className="btn btn-success" type="submit">
                Add
              </button>
            </form>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            {tasks.length === 0 ? (
              <div className="alert alert-secondary mb-0">No active tasks yet.</div>
            ) : (
              <ul className="list-group">
                {tasks.map((t) => (
                  <li
                    key={t.id}
                    className="list-group-item d-flex align-items-center justify-content-between"
                  >
                    <div className="d-flex align-items-center gap-2">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={!!checkedMap[t.id]}
                        onChange={() => toggleCheck(t.id)}
                        aria-label="Mark for completion"
                      />
                      <span>{t.text}</span>
                    </div>

                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-outline-primary btn-sm"
                        type="button"
                        onClick={() => handleComplete(t.id)}
                        disabled={!checkedMap[t.id]}
                      >
                        Complete
                      </button>

                      <button
                        className="btn btn-outline-danger btn-sm"
                        type="button"
                        onClick={() => dispatch(deleteTask(t.id))}
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-6">
        <div className="card shadow-sm">
          <div className="card-body">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <h3 className="h6 fw-bold mb-0">Completed Tasks</h3>
              <div className="d-flex align-items-center gap-2">
                <span className="badge text-bg-success">{completedCount}</span>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  type="button"
                  onClick={() => dispatch(clearCompleted())}
                  disabled={completedCount === 0}
                >
                  Clear
                </button>
              </div>
            </div>

            {completed.length === 0 ? (
              <div className="alert alert-secondary mb-0">No completed tasks yet.</div>
            ) : (
              <ul className="list-group">
                {completed.map((t) => (
                  <li key={t.id} className="list-group-item">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <div className="fw-semibold text-success">✔ {t.text}</div>
                        <small className="text-muted">
                          Completed at: {new Date(t.completedAt).toLocaleString()}
                        </small>
                      </div>
                      <span className="badge text-bg-success">Done</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
