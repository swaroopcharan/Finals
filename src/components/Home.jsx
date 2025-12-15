export default function Home() {
  return (
    <div className="row g-4">
      <div className="col-12">
        <div className="p-4 bg-light border rounded-3">
          <h1 className="display-6 fw-bold mb-2">Welcome!</h1>
          <p className="mb-0">
            This is my CSCI 6333 Portfolio app. Use the navigation bar to explore
            React Router pages, Redux global state, CRUD with Axios, form validation,
            and a paginated photo gallery with lazy loading.
          </p>
        </div>
      </div>

      <div className="col-12">
        <div className="alert alert-info mb-0">
          <strong>Note:</strong> UI is built using <strong>Bootstrap only</strong>.
        </div>
      </div>
    </div>
  );
}
