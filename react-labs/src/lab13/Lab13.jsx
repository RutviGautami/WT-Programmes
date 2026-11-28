import React, { useState, useEffect } from 'react';

export default function Lab13() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('React Learner');
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    document.title = `Count: ${count} | Lab 13`;
    return () => {
      document.title = 'WT ReactJS Labs (8 - 16)';
    };
  }, [count]);

  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-warning text-dark">
        <h5 className="mb-0">Lab 13: React Hooks (useState &amp; useEffect)</h5>
      </div>
      <div className="card-body d-flex flex-column gap-4">
        <div>
          <h6>1. <code>useState</code> Hook Demo</h6>
          <div className="d-flex align-items-center gap-2 mb-3">
            <button className="btn btn-danger btn-sm" onClick={() => setCount((c) => c - 1)}>-</button>
            <span className="fs-5 fw-bold px-2">{count}</span>
            <button className="btn btn-success btn-sm" onClick={() => setCount((c) => c + 1)}>+</button>
            <button className="btn btn-outline-secondary btn-sm" onClick={() => setCount(0)}>Reset</button>
          </div>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <small className="text-muted">Greeting: Hello, <strong>{name}</strong>!</small>
        </div>

        <hr className="my-0" />

        <div>
          <h6>2. <code>useEffect</code> Hook Demo (Live Timer &amp; Document Title Sync)</h6>
          <p className="mb-2">
            Elapsed Seconds: <span className="badge bg-dark fs-6">{seconds}s</span>
            <span className="ms-2 text-muted small">(Check browser tab title — it updates with <code>count</code>!)</span>
          </p>
          <button
            className={`btn btn-sm ${isRunning ? 'btn-outline-danger' : 'btn-outline-success'} me-2`}
            onClick={() => setIsRunning((r) => !r)}
          >
            {isRunning ? 'Pause Timer' : 'Resume Timer'}
          </button>
          <button className="btn btn-sm btn-outline-secondary" onClick={() => setSeconds(0)}>
            Reset Timer
          </button>
        </div>
      </div>
    </div>
  );
}
