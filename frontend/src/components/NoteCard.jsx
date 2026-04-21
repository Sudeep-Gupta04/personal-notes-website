function NoteCard({ note }) {
  return (
    <article className="note-card">
      {note.image_url && (
        <a href={note.image_url} target="_blank" rel="noopener noreferrer">
          <img className="note-image" src={note.image_url} alt={note.title} />
        </a>
      )}
      <div className="note-card-content">
        <h3>{note.title}</h3>
        <p>{note.content.length > 120 ? `${note.content.slice(0, 120)}...` : note.content}</p>
        <span className="note-date">
          {new Date(note.created_at).toLocaleString()}
        </span>
      </div>
    </article>
  );
}

export default NoteCard;
