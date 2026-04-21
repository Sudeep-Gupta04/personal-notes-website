import { useState } from "react";
import { generateNoteContent } from "../services/gemini";

function NoteForm({ onSubmit, submitting }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const [generationError, setGenerationError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit({ title, content, imageFile });
    setTitle("");
    setContent("");
    setImageFile(null);
    setPrompt("");
    setGenerationError("");
    event.target.reset();
  };

  const handleGenerate = async () => {
    setGenerating(true);
    setGenerationError("");

    try {
      const generatedContent = await generateNoteContent({ title, prompt });
      setContent(generatedContent);
    } catch (error) {
      setGenerationError(error.message || "Unable to generate note content.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <form className="panel form-panel" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter note title"
          required
        />
      </label>

      <label>
        Ask Gemini
        <textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          placeholder="Describe what you want Gemini to write for this note"
          rows="4"
        />
      </label>

      <div className="form-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={handleGenerate}
          disabled={submitting || generating}
        >
          {generating ? "Generating..." : "Generate With Gemini"}
        </button>
      </div>

      {generationError && <div className="error-text">{generationError}</div>}

      <label>
        Content
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Write your note here"
          rows="7"
          required
        />
      </label>

      <label>
        Optional Image
        <input
          type="file"
          accept="image/*"
          onChange={(event) => setImageFile(event.target.files?.[0] ?? null)}
        />
      </label>

      <button type="submit" disabled={submitting || generating}>
        {submitting ? "Saving..." : "Save Note"}
      </button>
    </form>
  );
}

export default NoteForm;
