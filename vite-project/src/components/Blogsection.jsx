import React from 'react';
import { Link } from 'react-router-dom';
import './BlogSection.css';

const BlogSection = () => {
  return (
    <div className="blog-section">
      <h2>My Blog Page</h2> 
      <div className="blog-grid">
        <div className="blog-card">
          <h3>Cypersecurity in modern world</h3>
          <p>Let see in details...</p>
          <Link to="/blog1" className="read-more">Read More</Link>
        </div>
        <div className="blog-card">
          <h3>The rise of women in tech</h3>
          <p>Let see the women rise...</p>
          <Link to="/blog2" className="read-more">Read More</Link>
        </div>
        <div className="blog-card">
          <h3>Green AI</h3>
          <p>AI is changing our world at lightning speed. Here's what's next...</p>
          <Link to="/blog3" className="read-more">Read More</Link>
        </div>
      </div>
    </div>
  );
};

export default BlogSection;
