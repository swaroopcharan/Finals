import { useMemo, useState } from "react";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function ContactForm() {
  const today = new Date();
  const todayISO = today.toISOString().split("T")[0]; // YYYY-MM-DD

  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => {
    setSubmitted(false);
    setErrors({});
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const dateIsPast = useMemo(() => {
    if (!form.date) return false;
    // Comparing as Date objects
    const chosen = new Date(form.date + "T00:00:00");
    const startOfToday = new Date(todayISO + "T00:00:00");
    return chosen < startOfToday;
  }, [form.date, todayISO]);

  const validate = () => {
    const next = {};

    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!isValidEmail(form.email)) next.email = "Email must be valid.";

    if (!form.date) next.date = "Date is required.";
    else if (dateIsPast) next.date = "Date cannot be in the past.";

    return next;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    setErrors(v);

    if (Object.keys(v).length > 0) return;

    console.log("Contact Form Submission:", form);

    setSubmitted(true);
    setForm({ name: "", email: "", date: "", message: "" });
  };

  return (
    <div className="row g-4">
      <div className="col-12">
        <h2 className="h4 fw-bold">Contact Form (Validation)</h2>
        <p className="text-muted mb-0">
          Includes required fields, email validation, and date validation (no past dates).
        </p>
      </div>

      <div className="col-12 col-lg-8">
        <div className="card shadow-sm">
          <div className="card-body">
            {submitted && (
              <div className="alert alert-success">
                Form submitted successfully! (Check console for logged data.)
              </div>
            )}

            <form onSubmit={onSubmit} className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label">Name *</label>
                <input
                  className={`form-control ${errors.name ? "is-invalid" : ""}`}
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Enter your name"
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">Email *</label>
                <input
                  className={`form-control ${errors.email ? "is-invalid" : ""}`}
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="your@email.com"
                />
                {errors.email && <div className="invalid-feedback">{errors.email}</div>}
              </div>

              <div className="col-12 col-md-6">
                <label className="form-label">Date *</label>
                <input
                  type="date"
                  className={`form-control ${errors.date ? "is-invalid" : ""}`}
                  name="date"
                  value={form.date}
                  onChange={onChange}
                  min={todayISO}
                />
                {errors.date && <div className="invalid-feedback">{errors.date}</div>}
                <div className="form-text">You cannot select dates before {todayISO}.</div>
              </div>

              <div className="col-12">
                <label className="form-label">Message (optional)</label>
                <textarea
                  className="form-control"
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  rows={4}
                  placeholder="Write your message..."
                />
              </div>

              <div className="col-12">
                <button className="btn btn-primary">Submit</button>
                <button
                  type="button"
                  className="btn btn-outline-secondary ms-2"
                  onClick={() => {
                    setErrors({});
                    setSubmitted(false);
                    setForm({ name: "", email: "", date: "", message: "" });
                  }}
                >
                  Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div className="col-12 col-lg-4">
        <div className="alert alert-info mb-0">
          <div className="fw-semibold mb-1">Validation Rules</div>
          <ul className="mb-0">
            <li>Name required</li>
            <li>Email required + valid</li>
            <li>Date required + not past</li>
            <li>Message optional</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
