import React from 'react';

export default function FunctionComp({ title = 'Function Component (Separate File)' }) {
  return (
    <div className="p-3 border rounded bg-light">
      <h6 className="text-success mb-1">{title}</h6>
      <p className="mb-0">
        This functional component is defined in <code>src/lab09/FunctionComp.jsx</code> and linked into <code>Lab09App.jsx</code>.
      </p>
    </div>
  );
}
