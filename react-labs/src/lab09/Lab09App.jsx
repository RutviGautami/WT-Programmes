import React from 'react';
import FunctionComp from './FunctionComp.jsx';
import ClassComp from './ClassComp.jsx';

export default function Lab09App() {
  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white">
        <h5 className="mb-0">Lab 9: Separate Function &amp; Class Components Linked in App</h5>
      </div>
      <div className="card-body d-flex flex-column gap-3">
        <div className="alert alert-secondary mb-0">
          <strong>Hello World!</strong> Both child components below are imported from separate files.
        </div>
        <FunctionComp />
        <ClassComp />
      </div>
    </div>
  );
}
