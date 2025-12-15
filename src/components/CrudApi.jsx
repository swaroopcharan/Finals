import axios from "axios";
import { useEffect, useMemo, useState } from "react";

const API = "https://jsonplaceholder.typicode.com/posts";

export default function CrudApi() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // form state (Create/Update)
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editId, setEditId] = useState(null);

  const canSubmit = useMemo(() => title.trim().length >= 3 && body.trim().length >= 5, [title, body]);

  const fetchPosts = async () => {
    setLoading(true);
    setErr("");
    try {
      const res = await axios.get(`${API}?_limit=8`);
      setPosts(res.data);
    } catch (e) {
      setErr("Failed to fetch posts. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const resetForm = () => {
    setTitle("");
    setBody("");
    setEditId(null);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;

    setLoading(true);
    setErr("");
    try {
      const res = await axios.post(API, { title, body, userId: 1 });
      setPosts((prev) => [{ ...res.data, id: Date.now() }, ...prev]); // local id so it looks real
      resetForm();
    } catch (e) {
      setErr("Create failed.");
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (p) => {
    setEditId(p.id);
    setTitle(p.title);
    setBody(p.body);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!canSubmit || editId == null) return;

    setLoading(true);
    setErr("");
    try {
      const res = await axios.put(`${API}/${editId}`, { id: editId, title, body, userId: 1 });
      setPosts((prev) => prev.map((p) => (p.id === editId ? { ...p, ...res.data } : p)));
      resetForm();
    } catch (e) {
      setErr("Update failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    setLoading(true);
    setErr("");
    try {
      await axios.delete(`${API}/${id}`);
      setPosts((prev) => prev.filter((p) => p.id !== id));
      if (editId === id) resetForm();
    } catch (e) {
      setErr("Delete failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row g-4">
      <div className="col-12">
        <h2 className="h4 fw-bold">CRUD Operations (Axios + JSONPlaceholder)</h2>
        <p className="text-muted mb-0">
          Demonstrates Create, Read, Update, Delete. (Writes are simulated by JSONPlaceholder.)
        </p>
      </div>

      <div className="col-12">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="h6 fw-bold mb-3">{editId ? `Update Post #${editId}` : "Create New Post"}</h3>

            {err && <div className="alert alert-danger">{err}</div>}
            {loading && <div className="alert alert-info py-2 mb-3">Loading...</div>}

            <form onSubmit={editId ? handleUpdate : handleCreate} className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label">Title</label>
                <input
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter title (min 3 chars)"
                />
              </div>

              <div className="col-12">
                <label className="form-label">Body</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder="Enter body (min 5 chars)"
                />
              </div>

              <div className="col-12 d-flex gap-2">
                <button className={`btn ${editId ? "btn-warning" : "btn-primary"}`} disabled={!canSubmit || loading}>
                  {editId ? "Update" : "Create"}
                </button>
                <button type="button" className="btn btn-outline-secondary" onClick={resetForm} disabled={loading}>
                  Reset
                </button>
                <button type="button" className="btn btn-outline-dark ms-auto" onClick={fetchPosts} disabled={loading}>
                  Refresh List
                </button>
              </div>

              {!canSubmit && (
                <div className="col-12">
                  <div className="alert alert-secondary py-2 mb-0">
                    Title must be at least 3 chars and Body at least 5 chars.
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      <div className="col-12">
        <div className="card shadow-sm">
          <div className="card-body">
            <h3 className="h6 fw-bold mb-3">Posts</h3>

            {posts.length === 0 ? (
              <div className="alert alert-secondary mb-0">No posts loaded.</div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: 80 }}>ID</th>
                      <th>Title</th>
                      <th>Body</th>
                      <th style={{ width: 170 }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {posts.map((p) => (
                      <tr key={p.id}>
                        <td className="fw-semibold">{p.id}</td>
                        <td>{p.title}</td>
                        <td className="text-muted">{p.body}</td>
                        <td>
                          <div className="d-flex gap-2">
                            <button className="btn btn-outline-primary btn-sm" onClick={() => startEdit(p)}>
                              Edit
                            </button>
                            <button className="btn btn-outline-danger btn-sm" onClick={() => handleDelete(p.id)}>
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
