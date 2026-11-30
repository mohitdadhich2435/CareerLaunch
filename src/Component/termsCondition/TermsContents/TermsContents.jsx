import "./TermsContents.css";

function TermsContents({ sections, activeId, onSelect }) {
  return (
    <aside className="terms-contents">
      <span className="contents-label">CONTENTS</span>
      <ul>
        {sections.map((s) => (
          <li key={s.id} className={activeId === s.id ? "active" : ""} onClick={() => onSelect(s.id)}>
            <span className="contents-num">{s.id}</span>
            {s.title}
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default TermsContents;