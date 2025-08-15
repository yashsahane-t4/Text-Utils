import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-container">
      <h2>About Our Website</h2>
      <p>
        Welcome to TextUtils! Our website provides a suite of text manipulation tools designed to help you format, analyze, and transform your text efficiently. Whether you need to convert case, remove extra spaces, count words, or perform other text utilities, TextUtils makes it quick and easy.
      </p>
      <ul>
        <li>Convert text to uppercase or lowercase</li>
        <li>Remove extra spaces</li>
        <li>Count words and characters</li>
        <li>Copy text with a single click</li>
        <li>And much more!</li>
      </ul>
      <p>
        Enhance your productivity with our simple and user-friendly text utilities.
      </p>
    </div>
  );
}

export default About;