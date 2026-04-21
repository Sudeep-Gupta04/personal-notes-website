import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

function SignupPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    const { error: signupError } = await supabase.auth.signUp(formData);

    setLoading(false);

    if (signupError) {
      setError(signupError.message);
      return;
    }

    setMessage("Signup successful. Check your email if confirmation is enabled.");
    navigate("/login");
  };

  return (
    <section className="auth-wrapper">
      <form className="panel auth-panel" onSubmit={handleSubmit}>
        <h1>Signup</h1>
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        {error && <p className="error-text">{error}</p>}
        {message && <p className="success-text">{message}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Signup"}
        </button>
        <p className="helper-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </section>
  );
}

export default SignupPage;
