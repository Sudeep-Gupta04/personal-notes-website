import { useEffect, useState } from "react";
import NoteCard from "../components/NoteCard";
import SearchBar from "../components/SearchBar";
import { useAuth } from "../context/AuthContext";
import { getNotesByUser, searchNotes } from "../services/api";

function DashboardPage() {
  const { user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadNotes = async () => {
    if (!user) {
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await getNotesByUser(user.id);
      setNotes(data);
    } catch (requestError) {
      setError("Unable to load notes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, [user]);

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadNotes();
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data = await searchNotes(user.id, searchTerm);
      setNotes(data);
    } catch (requestError) {
      setError("Search failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSearchTerm("");
    loadNotes();
  };

  return (
    <section className="page-stack">
      <div className="page-heading">
        <div>
          <h1>My Personal Folder</h1>
          <p>All your notes and images stay grouped in one private space.</p>
        </div>
      </div>

      <SearchBar
        value={searchTerm}
        onChange={setSearchTerm}
        onSearch={handleSearch}
        onClear={handleClear}
      />

      {loading && <div className="status-message">Loading notes...</div>}
      {error && <div className="error-text">{error}</div>}

      {!loading && !notes.length && (
        <div className="panel empty-state">
          <h2>No notes yet</h2>
          <p>Create your first note to start filling your folder.</p>
        </div>
      )}

      <div className="notes-grid">
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </section>
  );
}

export default DashboardPage;
