import React, { useState, useEffect } from 'react';

const DigitalClock = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Set up an interval to update the time every second
    const timerId = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Clean up the interval when the component unmounts
    return () => clearInterval(timerId);
  }, []);

  // Format time to HH:MM:SS string
  const formatTime = (date) => {
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.clockBox}>
        <h1 style={styles.timeText}>{formatTime(time)}</h1>
        <p style={styles.dateText}>{time.toDateString()}</p>
      </div>
    </div>
  );
};

// Basic inline styling for a modern look
const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#282c34',
    fontFamily: 'monospace',
  },
  clockBox: {
    padding: '2rem 3rem',
    borderRadius: '15px',
    backgroundColor: '#20232a',
    boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
    textAlign: 'center',
    border: '1px solid #61dafb',
  },
  timeText: {
    fontSize: '4rem',
    color: '#61dafb',
    margin: 0,
  },
  dateText: {
    fontSize: '1.2rem',
    color: '#abb2bf',
    marginTop: '10px',
  }
};

export default DigitalClock;