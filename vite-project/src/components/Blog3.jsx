import React from 'react';
import './Blog3.css';
import { Link } from 'react-router-dom';

const Blog3 = () => (
  <div className="blog3-page">
    <h2>Green AI: Sustainable Technology</h2>
    <p>AI is powerful—but it's also resource-intensive. Training large models can emit tons of CO₂. Green AI focuses on reducing the environmental footprint of AI systems by making them energy-efficient and sustainable.</p>
    <ul>
      <li>🌱 Use energy-efficient algorithms</li>
      <li>🔁 Model reuse and distillation</li>
      <li>🔋 Shift to renewable-powered data centers</li>
    </ul>
    <p>The future of AI must be both intelligent and environmentally responsible.</p>
    <Link to="/" className="read-more">← Back to Blogs</Link>
  </div>
);

export default Blog3;
