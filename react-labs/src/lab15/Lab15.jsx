import React, { useState } from 'react';

function CrudSection({ title, fields, initialItems }) {
  const [items, setItems] = useState(initialItems);
  const [form, setForm] = useState({});
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (key, val) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (fields.some((f) => !String(form[f.key] ?? '').trim())) return;

    if (editIndex !== null) {
      setItems((prev) => prev.map((item, idx) => (idx === editIndex ? { ...form } : item)));
      setEditIndex(null);
    } else {
      setItems((prev) => [...prev, { ...form }]);
    }
    setForm({});
  };

  const handleEdit = (idx) => {
    setForm({ ...items[idx] });
    setEditIndex(idx);
  };

  const handleDelete = (idx) => {
    setItems((prev) => prev.filter((_, i) => i !== idx));
    if (editIndex === idx) {
      setEditIndex(null);
      setForm({});
    }
  };

  return (
    <div>
      <h6>{title}</h6>
      <form onSubmit={handleSubmit} className="row g-2 mb-3">
        {fields.map((f) => (
          <div className="col-md-3" key={f.key}>
            <input
              type={f.type || 'text'}
              className="form-control form-control-sm"
              placeholder={f.label}
              value={form[f.key] || ''}
              onChange={(e) => handleChange(f.key, e.target.value)}
              required
            />
          </div>
        ))}
        <div className="col-md-3 d-flex gap-1">
          <button type="submit" className="btn btn-sm btn-primary">
            {editIndex !== null ? 'Update' : 'Add'}
          </button>
          {editIndex !== null && (
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => { setEditIndex(null); setForm({}); }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <table className="table table-bordered table-sm mb-0">
        <thead className="table-light">
          <tr>
            {fields.map((f) => <th key={f.key}>{f.label}</th>)}
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx}>
              {fields.map((f) => <td key={f.key}>{item[f.key]}</td>)}
              <td>
                <button className="btn btn-warning btn-sm me-1" onClick={() => handleEdit(idx)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(idx)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Lab15() {
  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white d-flex justify-content-between align-items-center flex-wrap gap-2">
        <h5 className="mb-0">Lab 15: CRUD Operation on Arrays in ReactJS</h5>
        <div className="btn-group btn-group-sm">
          <button className={`btn ${activeTab === 'products' ? 'btn-light' : 'btn-outline-light'}`} onClick={() => setActiveTab('products')}>1. Products (A)</button>
          <button className={`btn ${activeTab === 'students' ? 'btn-light' : 'btn-outline-light'}`} onClick={() => setActiveTab('students')}>2. Students (B)</button>
          <button className={`btn ${activeTab === 'faculties' ? 'btn-light' : 'btn-outline-light'}`} onClick={() => setActiveTab('faculties')}>3. Faculties (C)</button>
        </div>
      </div>
      <div className="card-body">
        {activeTab === 'products' && (
          <CrudSection
            title="Products Array CRUD"
            fields={[
              { key: 'id', label: 'Product ID' },
              { key: 'name', label: 'Product Name' },
              { key: 'price', label: 'Price (₹)', type: 'number' },
            ]}
            initialItems={[
              { id: 'P01', name: 'Laptop Stand', price: '999' },
              { id: 'P02', name: 'Webcam HD', price: '1899' },
            ]}
          />
        )}
        {activeTab === 'students' && (
          <CrudSection
            title="Students Array CRUD"
            fields={[
              { key: 'roll', label: 'Enrollment No' },
              { key: 'name', label: 'Student Name' },
              { key: 'branch', label: 'Branch' },
            ]}
            initialItems={[
              { roll: '23010101001', name: 'Aarav Patel', branch: 'CSE' },
              { roll: '23010101002', name: 'Diya Shah', branch: 'CSE' },
            ]}
          />
        )}
        {activeTab === 'faculties' && (
          <CrudSection
            title="Faculties Array CRUD"
            fields={[
              { key: 'id', label: 'Faculty ID' },
              { key: 'name', label: 'Faculty Name' },
              { key: 'dept', label: 'Department' },
            ]}
            initialItems={[
              { id: 'F01', name: 'Dr. Gopi Sanghani', dept: 'CSE' },
              { id: 'F02', name: 'Prof. Arjun Bala', dept: 'CSE' },
            ]}
          />
        )}
      </div>
    </div>
  );
}
