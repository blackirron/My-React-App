import React, { useState, useEffect } from 'react';

const ToDoApp = () => {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('ultra-tasks');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed

  useEffect(() => {
    localStorage.setItem('ultra-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTasks([{ id: Date.now(), text: input, completed: false }, ...tasks]);
    setInput('');
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const progress = tasks.length ? Math.round((tasks.filter(t => t.completed).length / tasks.length) * 100) : 0;

  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>
        {/* Header Section */}
        <div style={styles.header}>
          <h1 style={styles.title}>Workspace</h1>
          <div style={styles.progressWrapper}>
            <div style={{...styles.progressBar, width: `${progress}%`}}></div>
          </div>
          <p style={styles.progressText}>{progress}% Productivity Achieved</p>
        </div>

        {/* Input Section */}
        <form onSubmit={addTask} style={styles.inputArea}>
          <input
            style={styles.input}
            placeholder="Plan your next win..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" style={styles.addButton}>+</button>
        </form>

        {/* Filters */}
        <div style={styles.filterBar}>
          {['all', 'active', 'completed'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              style={{...styles.filterBtn, color: filter === f ? '#fff' : '#64748b'}}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* List Section */}
        <div style={styles.list}>
          {filteredTasks.map(task => (
            <div key={task.id} style={styles.item}>
              <div 
                style={{...styles.checkCircle, backgroundColor: task.completed ? '#10b981' : 'transparent'}}
                onClick={() => setTasks(tasks.map(t => t.id === task.id ? {...t, completed: !t.completed} : t))}
              >
                {task.completed && '✓'}
              </div>
              <span style={{
                ...styles.itemText, 
                textDecoration: task.completed ? 'line-through' : 'none',
                color: task.completed ? '#475569' : '#f1f5f9'
              }}>
                {task.text}
              </span>
              <button 
                onClick={() => setTasks(tasks.filter(t => t.id !== task.id))}
                style={styles.deleteBtn}
              >
                🗑️
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: '100vh',
    background: 'radial-gradient(circle at top left, #1e293b, #0f172a)',
    display: 'flex',
    justifyContent: 'center',
    paddingTop: '60px',
    fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif'
  },
  container: {
    width: '90%',
    maxWidth: '500px',
  },
  header: {
    marginBottom: '30px'
  },
  title: {
    color: '#fff',
    fontSize: '2.5rem',
    fontWeight: '800',
    margin: '0 0 15px 0',
    letterSpacing: '-1px'
  },
  progressWrapper: {
    height: '6px',
    background: '#334155',
    borderRadius: '10px',
    overflow: 'hidden'
  },
  progressBar: {
    height: '100%',
    background: 'linear-gradient(90deg, #6366f1, #a855f7)',
    transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
  },
  progressText: {
    color: '#94a3b8',
    fontSize: '0.85rem',
    marginTop: '8px'
  },
  inputArea: {
    display: 'flex',
    gap: '10px',
    marginBottom: '25px'
  },
  input: {
    flex: 1,
    padding: '16px 20px',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.05)',
    color: '#fff',
    fontSize: '1rem',
    outline: 'none',
  },
  addButton: {
    width: '56px',
    borderRadius: '16px',
    border: 'none',
    background: '#6366f1',
    color: '#fff',
    fontSize: '1.5rem',
    cursor: 'pointer',
    boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.4)'
  },
  filterBar: {
    display: 'flex',
    gap: '20px',
    marginBottom: '20px',
    borderBottom: '1px solid #334155',
    paddingBottom: '10px'
  },
  filterBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '600',
    padding: '0',
    transition: 'color 0.2s'
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    padding: '16px',
    background: 'rgba(255,255,255,0.03)',
    borderRadius: '16px',
    border: '1px solid rgba(255,255,255,0.05)',
    transition: 'transform 0.2s ease',
  },
  checkCircle: {
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    border: '2px solid #6366f1',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '15px',
    cursor: 'pointer',
    fontSize: '12px',
    color: '#fff'
  },
  itemText: {
    flex: 1,
    fontSize: '1rem',
  },
  deleteBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1.2rem',
    opacity: 0.6,
  }
};

export default ToDoApp;