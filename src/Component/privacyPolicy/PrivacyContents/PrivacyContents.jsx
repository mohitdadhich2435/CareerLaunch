import "./PrivacyContents.css";

function PrivacyContents({ sections, activeId, onSelect }) {
  return (
    <aside className="privacy-contents">
      <span className="contents-label">CONTENTS</span>
      <ul>
        {sections.map((s) => (
          <li
            key={s.id}
            className={activeId === s.id ? "active" : ""}
            onClick={() => onSelect(s.id)}
          >
            <span className="contents-num">{s.id}</span>
            {s.title}
          </li>
        ))}
      </ul>
    </aside>
    
  );
}

export default PrivacyContents;
