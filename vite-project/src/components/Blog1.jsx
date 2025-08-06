import React from 'react';
import './Blog1.css';
import { Link } from 'react-router-dom';

const Blog1 = () => (
  <div className="blog1-page">
    <h2>Cybersecurity in the Modern World</h2>
    <p>Cyber security is crucial in today's digital world, encompassing the technologies, processes, and practices used to protect systems, networks, and data from cyber threats. These threats include malware, phishing, social engineering, data breaches, and more. Effective cybersecurity is vital for individuals, businesses, and governments to safeguard sensitive information, maintain operational stability, and prevent financial and reputational damage.</p>
    <ul>
      <li>📌 Implement multi-factor authentication</li>
      <li>📌 Educate employees about phishing</li>
      <li>📌 Regular security audits</li>
    </ul>
    <p>As cyber threats evolve, so must our strategies. Stay secure and stay informed.</p>
    <Link to="/" className="read-more">← Back to Blogs</Link>
  </div>
);

export default Blog1;
