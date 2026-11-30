import { useEffect, useRef, useState } from "react";
import "./TermsBody.css";
import TermsContents from "../TermsContents/TermsContents";
import TermsSections from "../TermsSections/TermsSections";
import TermsContact from "../TermsContact/TermsContact";
import { termsSections } from "../../../data/termsData";

function TermsBody() {
  const [activeId, setActiveId] = useState(1);
  const observerRef = useRef(null);

  const handleSelect = (id) => {
    setActiveId(id);
    document
      .getElementById(`term-section-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  // Scroll-spy: automatically highlight whichever section is
  // currently in view, instead of relying on hover/click.
  useEffect(() => {
    const options = {
      root: null,
      rootMargin: "-120px 0px -60% 0px", // triggers when a section is near the top of the viewport
      threshold: 0,
    };

    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = Number(entry.target.id.replace("term-section-", ""));
          setActiveId(id);
        }
      });
    }, options);

    const targets = document.querySelectorAll(".terms-section");
    targets.forEach((el) => observerRef.current.observe(el));

    return () => observerRef.current?.disconnect();
  }, []);
  return (
    <section className="terms-body">
      <div className="container">
        <div className="terms-body-grid">
          <TermsContents sections = { termsSections } activeId = { activeId } onSelect = { handleSelect } />
          <TermsSections sections = { termsSections } />
          <TermsContact />
        </div>
      </div>
    </section>
  )

}
export default TermsBody;