import React, { useState, useRef, useEffect } from 'react';

const StopWatch = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const timerRef = useRef(null);

  const startStop = () => {
    if (isRunning) {
      clearInterval(timerRef.current);
    } else {
      const startTime = Date.now() - time;
      timerRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
    }
    setIsRunning(!isRunning);
  };

  const reset = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const addLap = () => {
    if (time > 0) {
      setLaps([time, ...laps]);
    }
  };

  const formatTime = (ms) => {
    const mins = Math.floor(ms / 60000);
    const secs = Math.floor((ms % 60000) / 1000);
    const centi = Math.floor((ms % 1000) / 10);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${centi.toString().padStart(2, '0')}`;
  };

  return (
    <div style={styles.container}>
      {/* Background Decorative Blobs */}
      <div style={styles.blob1}></div>
      <div style={styles.blob2}></div>

      <div style={styles.glassCard}>
        <h2 style={styles.title}>blackirron</h2>
        
        <div style={styles.displayContainer}>
          <div style={{...styles.glow, opacity: isRunning ? 1 : 0.4}}></div>
          <h1 style={styles.timeText}>{formatTime(time)}</h1>
        </div>

        <div style={styles.buttonGroup}>
          <button 
            onClick={reset} 
            style={{...styles.btn, ...styles.btnSecondary}}>
            Reset
          </button>
          
          <button 
            onClick={startStop} 
            style={{...styles.btn, ...(isRunning ? styles.btnStop : styles.btnStart)}}>
            {isRunning ? 'Pause' : 'Start'}
          </button>

          <button 
            onClick={addLap} 
            disabled={!isRunning}
            style={{...styles.btn, ...styles.btnSecondary, opacity: isRunning ? 1 : 0.5}}>
            Lap
          </button>
        </div>

        {laps.length > 0 && (
          <div style={styles.lapList}>
            {laps.map((lap, index) => (
              <div key={index} style={styles.lapItem}>
                <span>Lap {laps.length - index}</span>
                <span style={styles.lapTime}>{formatTime(lap)}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a',
    overflow: 'hidden',
    position: 'relative',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  blob1: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    background: 'linear-gradient(135deg, #3b82f6 0%, #2dd4bf 100%)',
    filter: 'blur(80px)',
    borderRadius: '50%',
    top: '10%',
    left: '20%',
    zIndex: 0,
  },
  blob2: {
    position: 'absolute',
    width: '300px',
    height: '300px',
    background: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)',
    filter: 'blur(80px)',
    borderRadius: '50%',
    bottom: '10%',
    right: '20%',
    zIndex: 0,
  },
  glassCard: {
    width: '380px',
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderRadius: '30px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    padding: '40px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
    zIndex: 1,
    textAlign: 'center',
  },
  title: {
    color: 'rgba(255,255,255,0.5)',
    letterSpacing: '8px',
    fontSize: '0.8rem',
    marginBottom: '20px',
  },
  displayContainer: {
    position: 'relative',
    margin: '30px 0',
  },
  timeText: {
    fontSize: '4rem',
    color: '#fff',
    fontWeight: '200',
    margin: 0,
    fontVariantNumeric: 'tabular-nums',
    position: 'relative',
    zIndex: 2,
  },
  glow: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '100%',
    height: '60px',
    background: '#3b82f6',
    filter: 'blur(40px)',
    transition: 'opacity 0.5s ease',
    zIndex: 1,
  },
  buttonGroup: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '12px',
    marginTop: '40px',
  },
  btn: {
    flex: 1,
    padding: '12px 0',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    color: '#fff',
  },
  btnStart: { background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)' },
  btnStop: { background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)' },
  btnSecondary: { background: 'rgba(255,255,255,0.1)', color: '#e2e8f0' },
  lapList: {
    marginTop: '30px',
    maxHeight: '150px',
    overflowY: 'auto',
    paddingRight: '5px',
    borderTop: '1px solid rgba(255,255,255,0.1)',
  },
  lapItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px 0',
    color: '#94a3b8',
    fontSize: '0.9rem',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
  },
  lapTime: { color: '#fff', fontFamily: 'monospace' }
};

export default StopWatch;