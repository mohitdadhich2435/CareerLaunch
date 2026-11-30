import "./HeroStats.css";
import { FaFileLines, FaChartColumn, FaHeadset, FaStar } from "react-icons/fa6";

function HeroStats() {
  const stats = [
    {
      icon: <FaFileLines />,
      number: "1200+",
      title: "Resumes Analyzed"
    },
    {
      icon: <FaChartColumn />,
      number: "95%",
      title: "ATS Accuracy"
    },
    {
      icon: <FaHeadset />,
      number: "24/7",
      title: "Support Available"
    },
    {
      icon: <FaStar />,
      number: "4.9/5",
      title: "Student Rating"
    }
  ];

  return (
    <section className="hero-stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((item, index) => (
            <div className="stat-card" key={index}>
              <div className="stat-icon">
                {item.icon}
              </div>
              <div>
                <h2>{item.number}</h2>
                <p>{item.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroStats;