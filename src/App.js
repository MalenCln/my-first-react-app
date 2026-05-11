import React, { useState } from 'react';

function StudentApp() {
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  const containerStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#eaeaea'
  };

  const cardStyle = {
    padding: '40px',
    backgroundColor: '#84bad7',
    borderRadius: '10px',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    textAlign: 'center'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1>My React Project</h1>
        
        <div style={{ marginBottom: '20px' }}>
          <h2>Count: {count}</h2>
          <button onClick={() => setCount(count + 1)}>Increase</button>
          <button onClick={() => setCount(count - 1)} style={{ margin: '0 10px' }}>Decrease</button>
          <button onClick={() => setCount(0)}>Reset</button>
          
          {count >= 5 && <h3 style={{ color: 'green', marginTop: '10px' }}>Goal Reached!</h3>}
        </div>

        <div style={{ marginTop: '30px' }}>
          <input 
            type="text" 
            value={text} 
            onChange={(e) => setText(e.target.value)} 
            placeholder="Type here..."
            style={{ padding: '8px', width: '200px' }}
          />
          <p style={{ marginTop: '10px' }}>You are typing: <strong>{text}</strong></p>
        </div>
      </div>
    </div>
  );
}

export default StudentApp;
