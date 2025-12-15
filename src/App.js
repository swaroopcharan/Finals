import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./components/Home";
import About from "./components/About";
import ReduxTodo from "./components/ReduxTodo";
import CrudApi from "./components/CrudApi";
import PhotoGallery from "./components/PhotoGallery";
import ContactForm from "./components/ContactForm";

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/redux" element={<ReduxTodo />} />
          <Route path="/crud" element={<CrudApi />} />
          <Route path="/gallery" element={<PhotoGallery />} />
          <Route path="/contact" element={<ContactForm />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
