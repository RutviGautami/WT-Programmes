import React, { useState } from 'react';

function SimpleCalculator() {
  const [expr, setExpr] = useState('');

  const handleClick = (val) => setExpr((prev) => (prev === 'Error' ? val : prev + val));
  const clear = () => setExpr('');
  const backspace = () => setExpr((prev) => prev.slice(0, -1));
  const calculate = () => {
    try {
      const res = Function(`"use strict"; return (${expr || 0})`)();
      setExpr(Number.isFinite(res) ? String(parseFloat(res.toFixed(8))) : 'Error');
    } catch {
      setExpr('Error');
    }
  };

  const buttons = ['AC', 'DEL', '%', '/', '7', '8', '9', '*', '4', '5', '6', '-', '1', '2', '3', '+', '00', '0', '.', '='];

  return (
    <div className="p-3 bg-dark text-white rounded" style={{ maxWidth: '300px' }}>
      <h6 className="text-info mb-2">1. Simple Calculator</h6>
      <input type="text" className="form-control text-end mb-2 font-monospace" value={expr} readOnly placeholder="0" />
      <div className="calc-grid">
        {buttons.map((b) => (
          <button
            key={b}
            className={`btn ${b === '=' ? 'btn-success' : b === 'AC' || b === 'DEL' ? 'btn-danger' : 'btn-secondary'}`}
            onClick={() => {
              if (b === 'AC') clear();
              else if (b === 'DEL') backspace();
              else if (b === '=') calculate();
              else handleClick(b);
            }}
          >
            {b}
          </button>
        ))}
      </div>
    </div>
  );
}

function ScientificCalculator() {
  const [expr, setExpr] = useState('');
  const [deg, setDeg] = useState(true);

  const append = (val) => setExpr((prev) => (prev === 'Error' ? val : prev + val));

  const evalVal = () => Number(Function(`"use strict"; return (${expr || 0})`)());

  const applySci = (fn) => {
    try {
      const v = evalVal();
      const angle = deg ? (v * Math.PI) / 180 : v;
      let res;
      if (fn === 'sin') res = Math.sin(angle);
      else if (fn === 'cos') res = Math.cos(angle);
      else if (fn === 'tan') res = Math.tan(angle);
      else if (fn === 'sqrt') res = Math.sqrt(v);
      else if (fn === 'sq') res = v * v;
      else if (fn === 'log') res = Math.log10(v);
      else if (fn === 'ln') res = Math.log(v);
      else if (fn === 'fact') {
        if (v < 0 || !Number.isInteger(v)) res = NaN;
        else {
          res = 1;
          for (let i = 2; i <= v; i++) res *= i;
        }
      }
      setExpr(Number.isFinite(res) ? String(parseFloat(res.toFixed(8))) : 'Error');
    } catch {
      setExpr('Error');
    }
  };

  const calculate = () => {
    try {
      const res = evalVal();
      setExpr(Number.isFinite(res) ? String(parseFloat(res.toFixed(8))) : 'Error');
    } catch {
      setExpr('Error');
    }
  };

  return (
    <div className="p-3 bg-dark text-white rounded" style={{ maxWidth: '380px' }}>
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h6 className="text-warning mb-0">2. Scientific Calculator</h6>
        <label className="small">
          <input type="checkbox" checked={deg} onChange={(e) => setDeg(e.target.checked)} className="me-1" />
          DEG
        </label>
      </div>
      <input type="text" className="form-control text-end mb-2 font-monospace" value={expr} readOnly placeholder="0" />
      <div className="sci-calc-grid">
        {['sin', 'cos', 'tan', 'log', 'ln'].map((fn) => (
          <button key={fn} className="btn btn-outline-info btn-sm" onClick={() => applySci(fn)}>{fn}</button>
        ))}
        <button className="btn btn-outline-info btn-sm" onClick={() => applySci('sqrt')}>√</button>
        <button className="btn btn-outline-info btn-sm" onClick={() => applySci('sq')}>x²</button>
        <button className="btn btn-outline-info btn-sm" onClick={() => applySci('fact')}>n!</button>
        <button className="btn btn-danger btn-sm" onClick={() => setExpr('')}>AC</button>
        <button className="btn btn-danger btn-sm" onClick={() => setExpr((p) => p.slice(0, -1))}>DEL</button>

        {['(', ')', '**', '%', '/'].map((op) => (
          <button key={op} className="btn btn-secondary btn-sm" onClick={() => append(op)}>{op === '**' ? 'x^y' : op}</button>
        ))}
        <button className="btn btn-outline-warning btn-sm" onClick={() => append(Math.PI.toFixed(5))}>π</button>
        {['7', '8', '9', '*'].map((k) => (
          <button key={k} className={`btn ${k === '*' ? 'btn-secondary' : 'btn-light'} btn-sm`} onClick={() => append(k)}>{k}</button>
        ))}
        <button className="btn btn-outline-warning btn-sm" onClick={() => append(Math.E.toFixed(5))}>e</button>
        {['4', '5', '6', '-'].map((k) => (
          <button key={k} className={`btn ${k === '-' ? 'btn-secondary' : 'btn-light'} btn-sm`} onClick={() => append(k)}>{k}</button>
        ))}
        <button className="btn btn-light btn-sm" onClick={() => append('00')}>00</button>
        {['1', '2', '3', '+'].map((k) => (
          <button key={k} className={`btn ${k === '+' ? 'btn-secondary' : 'btn-light'} btn-sm`} onClick={() => append(k)}>{k}</button>
        ))}
        <button className="btn btn-light btn-sm" onClick={() => append('0')}>0</button>
        <button className="btn btn-light btn-sm" onClick={() => append('.')}>.</button>
        <button className="btn btn-success btn-sm" style={{ gridColumn: 'span 3' }} onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default function Lab14() {
  return (
    <div className="card shadow-sm">
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">Lab 14: GUI Simple &amp; Scientific Calculators in ReactJS</h5>
      </div>
      <div className="card-body d-flex flex-wrap gap-4 justify-content-around">
        <SimpleCalculator />
        <ScientificCalculator />
      </div>
    </div>
  );
}
