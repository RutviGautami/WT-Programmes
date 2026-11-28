import React from 'react';
import { Routes, Route, NavLink, Navigate } from 'react-router-dom';
import Lab08 from './lab08/Lab08.jsx';
import Lab09App from './lab09/Lab09App.jsx';
import Lab10 from './lab10/Lab10.jsx';
import Lab11 from './lab11/Lab11.jsx';
import Lab12 from './lab12/Lab12.jsx';
import Lab13 from './lab13/Lab13.jsx';
import Lab14 from './lab14/Lab14.jsx';
import Lab15 from './lab15/Lab15.jsx';
import Lab16 from './lab16/Lab16.jsx';

const labs = [
  { path: '/lab08', label: 'Lab 8: JSX & Components' },
  { path: '/lab09', label: 'Lab 9: Separate Files' },
  { path: '/lab10', label: 'Lab 10: Props & Events' },
  { path: '/lab11', label: 'Lab 11: map() Arrays' },
  { path: '/lab12', label: 'Lab 12: Routing (15 Pages)' },
  { path: '/lab13', label: 'Lab 13: Hooks' },
  { path: '/lab14', label: 'Lab 14: Calculators' },
  { path: '/lab15', label: 'Lab 15: Array CRUD' },
  { path: '/lab16', label: 'Lab 16: MockAPI CRUD' },
];

export default function App() {
  return (
    <div className="container py-4">
      <div className="mb-3">
        <h3 className="fw-bold mb-1">2301CS303 Web Technology — ReactJS Labs (8 to 16)</h3>
        <p className="text-muted mb-3">Select any lab below to inspect and interact with its implementation.</p>
        <div className="d-flex flex-wrap gap-2">
          {labs.map((lab) => (
            <NavLink
              key={lab.path}
              to={lab.path}
              className={({ isActive }) =>
                `btn btn-sm lab-nav-pill ${isActive ? 'btn-primary' : 'btn-outline-primary'}`
              }
            >
              {lab.label}
            </NavLink>
          ))}
        </div>
      </div>

      <Routes>
        <Route path="/" element={<Navigate to="/lab08" replace />} />
        <Route path="/lab08" element={<Lab08 />} />
        <Route path="/lab09" element={<Lab09App />} />
        <Route path="/lab10" element={<Lab10 />} />
        <Route path="/lab11" element={<Lab11 />} />
        <Route path="/lab12/*" element={<Lab12 />} />
        <Route path="/lab13" element={<Lab13 />} />
        <Route path="/lab14" element={<Lab14 />} />
        <Route path="/lab15" element={<Lab15 />} />
        <Route path="/lab16" element={<Lab16 />} />
      </Routes>
    </div>
  );
}
