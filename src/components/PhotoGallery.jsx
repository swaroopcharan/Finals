import axios from "axios";
import { useEffect, useMemo, useState } from "react";

const API = "https://picsum.photos/v2/list";

export default function PhotoGallery() {
  const [allImages, setAllImages] = useState([]);
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const totalPages = useMemo(() => {
    if (allImages.length === 0) return 1;
    return Math.ceil(allImages.length / pageSize);
  }, [allImages.length]);

  const currentImages = useMemo(() => {
    const start = (page - 1) * pageSize;
    return allImages.slice(start, start + pageSize);
  }, [allImages, page]);

  const fetchImages = async () => {
    setLoading(true);
    setErr("");
    try {
      // Fetch enough images so pagination is meaningful.
      // Picsum supports "page" and "limit" but returns different pages;
      // easiest is to fetch a set and paginate locally.
      const res = await axios.get(`${API}?page=1&limit=36`);
      setAllImages(res.data);
      setPage(1);
    } catch (e) {
      setErr("Failed to load images. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const prev = () => setPage((p) => Math.max(1, p - 1));
  const next = () => setPage((p) => Math.min(totalPages, p + 1));

  return (
    <div className="row g-4">
      <div className="col-12">
        <div className="d-flex align-items-start justify-content-between flex-wrap gap-2">
          <div>
            <h2 className="h4 fw-bold mb-1">Photo Gallery (Pagination + Lazy Loading)</h2>
            <p className="text-muted mb-0">6 images per page with Previous/Next buttons.</p>
          </div>

          <button className="btn btn-outline-dark" onClick={fetchImages} disabled={loading}>
            Refresh
          </button>
        </div>
      </div>

      <div className="col-12">
        {err && <div className="alert alert-danger">{err}</div>}
        {loading && <div className="alert alert-info">Loading images...</div>}
      </div>

      <div className="col-12">
        {currentImages.length === 0 && !loading ? (
          <div className="alert alert-secondary mb-0">No images to display.</div>
        ) : (
          <div className="row g-3">
            {currentImages.map((img) => (
              <div className="col-12 col-md-6 col-lg-4" key={img.id}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={img.download_url}
                    className="card-img-top"
                    alt={`By ${img.author}`}
                    loading="lazy"
                    style={{ objectFit: "cover", height: 220 }}
                  />
                  <div className="card-body">
                    <div className="fw-semibold">Author</div>
                    <div className="text-muted">{img.author}</div>
                    <a
                      className="btn btn-sm btn-outline-primary mt-3"
                      href={img.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open Source
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="col-12">
        <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
          <button className="btn btn-secondary" onClick={prev} disabled={page === 1 || loading}>
            Previous
          </button>

          <div className="alert alert-light border mb-0 py-2">
            Page <strong>{page}</strong> of <strong>{totalPages}</strong>
          </div>

          <button className="btn btn-secondary" onClick={next} disabled={page === totalPages || loading}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
