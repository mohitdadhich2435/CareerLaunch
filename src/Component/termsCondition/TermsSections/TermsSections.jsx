import "./TermsSections.css";

function TermsSections({ sections }) {
  return (
    <div className="terms-sections">
      {sections.map((s) => (
        <div className="terms-section" id={`term-section-${s.id}`} key={s.id}>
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

export default TermsSections;
