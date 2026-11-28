import React, { useState } from 'react';

function StudentBadge({ name, branch, sem }) {
  return (
    <div className="p-3 border rounded bg-white">
      <strong>Props Demo:</strong> Name: {name} | Branch: {branch} | Sem: {sem}
    </div>
  );
}

function ConditionalPanel({ isDisplay, children }) {
  if (!isDisplay) {
    return (
      <div className="alert alert-warning mb-0">
        Element hidden because <code>isDisplay</code> is <strong>false</strong>.
      </div>
    );
  }
  return <div className="alert alert-success mb-0">{children}</div>;
}

export default function Lab10() {
  const [clickCount, setClickCount] = useState(0);
  const [inputText, setInputText] = useState('');
  const [isDisplay, setIsDisplay] = useState(true);

  const handleGreet = (user) => {
    alert(`Event Handling Triggered! Hello, ${user}!`);
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-info text-dark">
        <h5 className="mb-0">Lab 10: Props, Event Handling &amp; Conditional Rendering</h5>
      </div>
      <div className="card-body d-flex flex-column gap-3">
        <div>
          <h6>1. ReactJS Props</h6>
          <div className="d-flex flex-column gap-2">
            <StudentBadge name="Rutvi" branch="CSE" sem={3} />
            <StudentBadge name="Aarav" branch="IT" sem={3} />
          </div>
        </div>

        <div>
          <h6>2. Event Handling in ReactJS</h6>
          <div className="d-flex flex-wrap gap-2 align-items-center mb-2">
            <button className="btn btn-primary btn-sm" onClick={() => setClickCount((c) => c + 1)}>
              Click Me (Count: {clickCount})
            </button>
            <button className="btn btn-outline-secondary btn-sm" onClick={() => handleGreet('Student')}>
              Trigger Alert Event
            </button>
          </div>
          <input
            type="text"
            className="form-control"
            placeholder="Type here to test onChange event..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
          <small className="text-muted">Live input value: {inputText || '(empty)'}</small>
        </div>

        <div>
          <h6>3. Conditional Rendering (<code>isDisplay</code> attribute)</h6>
          <div className="form-check form-switch mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              id="isDisplayToggle"
              checked={isDisplay}
              onChange={(e) => setIsDisplay(e.target.checked)}
            />
            <label className="form-check-label" htmlFor="isDisplayToggle">
              isDisplay = {String(isDisplay)}
            </label>
          </div>
          <ConditionalPanel isDisplay={isDisplay}>
            This element is visible because <code>isDisplay=&#123;true&#125;</code>!
          </ConditionalPanel>
        </div>
      </div>
    </div>
  );
}
