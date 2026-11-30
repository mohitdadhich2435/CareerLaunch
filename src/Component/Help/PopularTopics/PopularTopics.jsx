import "./PopularTopics.css";
import { articles } from "../../../data/helpTopics";

import { FaArrowRight } from "react-icons/fa6";

function PopularTopics() {

  return (
    <section className="popular-articles">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">
            POPULAR TOIPCS
          </span>
          <h2>
            Browse Help Topics
          </h2>
          <p>
            Choose a topic and quickly find the answers you need.
          </p>
        </div>
        <div className="articles-grid">
          {articles.map((article, index) => (
            <div className="article-card" key={index}>
              <div className="article-icon">
                {article.icon}
              </div>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <div className="article-footer">
                <span>{article.time}</span>
                <FaArrowRight />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
  
}

export default PopularTopics;