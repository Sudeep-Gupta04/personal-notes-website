import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function HomePage() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="status-message">Loading workspace...</div>;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <section className="home-page">
      <div className="hero-card">
        <div className="hero-copy">
          <span className="hero-eyebrow">Private notes, image support, AI drafting</span>
          <h1>Keep your ideas in one personal folder.</h1>
          <p className="hero-text">
            This website lets you create private notes, attach images, search through your saved
            content, and use Gemini to help draft note text faster.
          </p>
          <div className="hero-actions">
            <Link className="hero-button" to="/signup">
              Create account
            </Link>
            <Link className="hero-link" to="/login">
              I already have an account
            </Link>
          </div>
        </div>

        <div className="hero-preview panel">
          <div className="preview-chip">What you can do</div>
          <ul className="feature-list">
            <li>Save personal notes in your own private space.</li>
            <li>Upload images together with note content.</li>
            <li>Search notes quickly from your dashboard.</li>
            <li>Generate draft text while creating a note.</li>
          </ul>
        </div>
      </div>

      <div className="home-grid">
        <article className="panel info-card">
          <h2>Simple workspace</h2>
          <p>
            Open your dashboard to see all notes in one place, then create new ones whenever you
            want.
          </p>
        </article>

        <article className="panel info-card">
          <h2>Built for quick capture</h2>
          <p>
            Add text, include an image, and keep everything organized without jumping across
            screens.
          </p>
        </article>

        <article className="panel info-card">
          <h2>Fast access after signup</h2>
          <p>
            New users are signed in immediately when the project settings allow it, so they can
            start using the app right away.
          </p>
        </article>
      </div>
    </section>
  );
}

export default HomePage;
