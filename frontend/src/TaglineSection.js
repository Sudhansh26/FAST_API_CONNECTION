import React from 'react';
import './TaglineSection.css';

const TaglineSection = () => {
  return (
    <div className="tagline-card">
      <div className="tagline-content">
        <h3>📈 Track. Manage. Grow.</h3>
        <p>Simple inventory system built with FastAPI and React.</p>
        <div className="company-badge">
          <span className="powered-by">Powered by</span>
          <span className="company-name">Tracker</span>
        </div>
      </div>
    </div>
  );
};

export default TaglineSection;
