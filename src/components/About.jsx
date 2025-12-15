export default function About() {
  return (
    <div className="row g-4">
      <div className="col-12">
        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="h4 fw-bold mb-2">About Me / My Work</h2>
            <p className="mb-3">
              I build React applications with clean routing, reusable components,
              global state management, API integration, and user-friendly UX.
            </p>

            <ul className="list-group">
              <li className="list-group-item">
                <strong>React Router:</strong> Multi-page navigation (SPA)
              </li>
              <li className="list-group-item">
                <strong>Redux Toolkit:</strong> Global state with actions & reducers
              </li>
              <li className="list-group-item">
                <strong>Axios CRUD:</strong> Create / Read / Update / Delete data
              </li>
              <li className="list-group-item">
                <strong>Forms:</strong> Controlled inputs + validation
              </li>
              <li className="list-group-item">
                <strong>Optimization:</strong> Pagination + lazy loaded images
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
