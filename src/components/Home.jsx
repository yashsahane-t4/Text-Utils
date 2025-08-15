import React, { useState } from 'react';
import './Home.css';

function Home() {
  const [text, setText] = useState('');

  const handleUppercase = () => setText(text.toUpperCase());
  const handleLowercase = () => setText(text.toLowerCase());
  const handleClear = () => setText('');
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    alert('Text copied to clipboard!');
  };
  const handleRemoveSpaces = () => setText(text.replace(/\s+/g, ' ').trim());

  return (
    <div className="home-container">
      <h1>Text Utilities</h1>
      <textarea
        className="text-area"
        value={text}
        onChange={e => setText(e.target.value)}
        rows={8}
        placeholder="Enter your text here..."
      />
      <div className="button-group">
        <button onClick={handleUppercase}>Uppercase</button>
        <button onClick={handleLowercase}>Lowercase</button>
        <button onClick={handleRemoveSpaces}>Remove Extra Spaces</button>
        <button onClick={handleCopy}>Copy</button>
        <button onClick={handleClear}>Clear</button>
      </div>
      <div className="summary">
        <p>Characters: {text.length}</p>
        <p>Words: {text.trim() ? text.trim().split(/\s+/).length : 0}</p>
      </div>
    </div>
  );
}

export default Home;