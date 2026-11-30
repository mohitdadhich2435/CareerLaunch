import "./PrivacySections.css";

function PrivacySections({ sections, setActiveId }) {
  return (
    <div className="privacy-sections">
      {sections.map((s) => (
        <div
          className="privacy-section"
          id={`section-${s.id}`}
          key={s.id}
          onMouseEnter={() => setActiveId(s.id)}
        >
          <div className="section-title">
            <span className="section-num">{s.id}</span>
            <h2>{s.title}</h2>
          </div>
          {s.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default PrivacySections;
