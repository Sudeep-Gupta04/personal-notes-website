import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";

function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link className="brand" to={user ? "/dashboard" : "/"}>
        Personal Notes Folder
      </Link>

      <nav className="nav-links">
        {user ? (
          <>
            <Link to="/dashboard">My Folder</Link>
            <Link to="/create">Create Note</Link>
            <button className="secondary-button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/">Home</Link>
            <Link to="/login">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
