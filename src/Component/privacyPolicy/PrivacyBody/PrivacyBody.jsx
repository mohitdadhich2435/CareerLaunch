import { useState } from "react";
import "./PrivacyBody.css";
import PrivacyContents from "../PrivacyContents/PrivacyContents";
import PrivacySections from "../PrivacySections/PrivacySections";
import PrivacyContact from "../PrivacyContact/PrivacyContact";
import { privacySections } from "../../../data/privacyData";

function PrivacyBody() {
  const [activeId, setActiveId] = useState(1);

  const handleSelect = (id) => {
    setActiveId(id);
    document
      .getElementById(`section-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="privacy-body">
      <div className="container">
        <div className="privacy-body-grid">
          <PrivacyContents
            sections={ privacySections }
            activeId={ activeId }
            onSelect={ handleSelect }
          />
          <PrivacySections
            sections={ privacySections}
            setActiveId={ setActiveId }
          />
          <PrivacyContact />
        </div>
      </div>
    </section>
  );
}

export default PrivacyBody;
