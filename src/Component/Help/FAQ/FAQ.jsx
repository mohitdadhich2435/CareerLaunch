import "./FAQ.css";
import { Accordion } from "react-bootstrap";
import { faqs } from "../../../data/faqData";

function FAQ() {
  return (
    <section className="faq-section">
      <div className="container">
        <div className="section-heading">
          <span className="section-tag">FREQUENTLY ASKED QUESTIONS</span>
          <h2>Common Questions</h2>
          <p>
            Find quick answers to the most common questions about CareerLaunch.
          </p>
        </div>
        <Accordion defaultActiveKey="0">
          {faqs.map((faq, index) => (
            <Accordion.Item eventKey={index.toString()} key={index} >
              <Accordion.Header>
                {faq.question}
              </Accordion.Header>
              <Accordion.Body>
                {faq.answer}
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default FAQ;