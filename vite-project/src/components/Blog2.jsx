import React from 'react';
import './Blog2.css';
import { Link } from 'react-router-dom';

const Blog2 = () => (
  <div className="blog2-page">
    <h2>The Rise of Women in Tech</h2>
    <p>The representation of women in the tech industry is increasing, though significant gender gaps remain, especially in leadership roles. While women make up a smaller percentage of the overall tech workforce compared to men, initiatives and programs focused on diversity and inclusion are driving positive change and encouraging more women to pursue careers in technology. </p>
    <ul>
      <li>👩‍💻 Women Who Code</li>
      <li>🌍 Tech inclusion programs</li>
      <li>🚀 STEM scholarships and mentorships</li>
    </ul>
    <p>Empowering women in tech isn’t just about equity—it drives innovation and growth for everyone.</p>
    <Link to="/" className="read-more">← Back to Blogs</Link>
  </div>
);

export default Blog2;
