import "./BusinessForm.css";

import { FaClock, FaCalendarCheck, FaCalendarDay } from "react-icons/fa6";

function BusinessForm() {
  return (
    <section className="business-hours">
      <div className="container">

        <div className="hours-header text-center">

          <span className="section-tag">
            BUSINESS HOURS
          </span>

          <h2 className="section-title">
            We're Available To Help
          </h2>

          <p className="section-subtitle">
            Our support team is available during the following hours.
          </p>

        </div>

        <div className="row g-4">

          <div className="col-md-4">

            <div className="hours-card">

              <FaCalendarCheck className="hours-icon" />

              <h4>Monday - Friday</h4>

              <p>9:00 AM - 6:00 PM</p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="hours-card">

              <FaCalendarDay className="hours-icon" />

              <h4>Saturday</h4>

              <p>10:00 AM - 2:00 PM</p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="hours-card">

              <FaClock className="hours-icon" />

              <h4>Sunday</h4>

              <p>Closed</p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default BusinessForm;