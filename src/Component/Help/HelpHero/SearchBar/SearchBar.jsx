import "./SearchBar.css";

import { FaMagnifyingGlass, FaKeyboard } from "react-icons/fa6";

function HelpSearch() {

  return (
    <section className="help-search">
      <div className="container">
        <div className="search-card">
          <div className="search-left">
            <div className="search-icon">
              <FaMagnifyingGlass />
            </div>
            <input type="text" placeholder="Search FAQs, Resume Analysis, ATS Score..." />
          </div>
          <div className="search-shortcut">
            <FaKeyboard />
            <span>Ctrl + K</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HelpSearch;