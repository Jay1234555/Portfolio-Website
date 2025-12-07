import React from "react";

function Resume() {
  return (
    <section id="resume" className="section section-alt">
      <h2>Resume</h2>
      <p>
        You can download my resume using the link below:
      </p><br/>
      <a
        href="/aniket_resume_final.pdf" // place your resume.pdf in public folder
        className="btn-secondary"
        target="_blank"
        rel="noreferrer"
      >
        Download Resume
      </a>
    </section>
  );
}

export default Resume;
