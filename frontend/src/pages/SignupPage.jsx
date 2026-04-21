import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";

function SignupPage() {
  const { user, loading: authLoading } = useAuth();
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

    const { data, error: signupError } = await supabase.auth.signUp(formData);

    if (signupError) {
      setLoading(false);
      setError(signupError.message);
      return;
    }

    if (data.session) {
      setLoading(false);
      navigate("/dashboard");
      return;
    }

    const { error: loginError } = await supabase.auth.signInWithPassword(formData);

    setLoading(false);

    if (!loginError) {
      navigate("/dashboard");
      return;
    }

    setMessage(
      "Account created. Direct login is not available until email confirmation is completed."
    );
  };

  if (!authLoading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <section className="auth-wrapper">
      <form className="panel auth-panel" onSubmit={handleSubmit}>
        <h1>Signup</h1>
        <p className="helper-text">Create your account and start saving notes immediately.</p>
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
