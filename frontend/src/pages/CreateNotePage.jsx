import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NoteForm from "../components/NoteForm";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabaseClient";
import { createNote } from "../services/api";

function CreateNotePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const uploadImage = async (imageFile) => {
    if (!imageFile || !user) {
      return "";
    }

    const fileName = `${user.id}/${Date.now()}-${imageFile.name}`;

    const { error: uploadError } = await supabase.storage
      .from("note-images")
      .upload(fileName, imageFile, { upsert: true });

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    const {
      data: { publicUrl }
    } = supabase.storage.from("note-images").getPublicUrl(fileName);

    return publicUrl;
  };

  const handleCreateNote = async ({ title, content, imageFile }) => {
    setSubmitting(true);
    setError("");

    try {
      const imageUrl = await uploadImage(imageFile);

      await createNote({
        title,
        content,
        imageUrl,
        userId: user.id
      });

      navigate("/dashboard");
    } catch (requestError) {
      setError(requestError.message || "Unable to create note.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-stack create-note-layout">
      <div className="page-heading create-note-heading">
        <div>
          <h1>Create Note</h1>
          <p>Add text, ask Gemini to draft note content, and save it to your personal folder.</p>
        </div>
      </div>

      {error && <div className="error-text">{error}</div>}
      <NoteForm onSubmit={handleCreateNote} submitting={submitting} />
    </section>
  );
}

export default CreateNotePage;
