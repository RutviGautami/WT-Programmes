import React, { Component } from 'react';

class SimpleClassComponent extends Component {
  render() {
    return (
      <div className="alert alert-info mb-0">
        <strong>Class Component:</strong> Hello from <code>SimpleClassComponent</code> extending <code>React.Component</code>!
      </div>
    );
  }
}

function SimpleFunctionComponent() {
  return (
    <div className="alert alert-success mb-0">
      <strong>Function Component:</strong> Hello from <code>SimpleFunctionComponent</code>!
    </div>
  );
}

export default function Lab08() {
  const course = '2301CS303 - Web Technology';
  const year = 2024;
  const topics = ['React Setup', 'Hello World', 'JSX', 'Class Component', 'Function Component'];

  const jsxBoxStyle = {
    backgroundColor: '#eff6ff',
    border: '1px solid #93c5fd',
    borderRadius: '8px',
    padding: '12px',
  };

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Lab 8: ReactJS Environment, Hello World, JSX & Components</h5>
      </div>
      <div className="card-body d-flex flex-column gap-3">
        <div>
          <h6>1 &amp; 2. Hello World in ReactJS</h6>
          <p className="fs-5 fw-semibold text-primary mb-0">Hello, World! Welcome to ReactJS.</p>
        </div>

        <div style={jsxBoxStyle}>
          <h6>3. JSX Demonstration</h6>
          <p className="mb-1">Course: <strong>{course}</strong> | Year: <strong>{year}</strong></p>
          <p className="mb-1">Inline expression: 10 + 20 = <strong>{10 + 20}</strong></p>
          <small className="text-muted">Topics covered: {topics.join(' • ')}</small>
        </div>

        <div>
          <h6>4. Simple Class Component</h6>
          <SimpleClassComponent />
        </div>

        <div>
          <h6>5. Simple Function Component</h6>
          <SimpleFunctionComponent />
        </div>
      </div>
    </div>
  );
}
