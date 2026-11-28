import React, { useState } from 'react';

const simpleNumbers = [10, 20, 30, 40, 50];

const faculties = [
  { id: 1, name: 'Dr. Gopi Sanghani', role: 'Dean - Faculty of CS', img: '/f1.png' },
  { id: 2, name: 'Prof. Arjun Bala', role: 'Assistant Professor', img: '/f2.png' },
  { id: 3, name: 'Dr. Pradyumansinh Jadeja', role: 'Professor', img: '/f3.png' },
  { id: 4, name: 'Prof. Shruti Maniar', role: 'Assistant Professor', img: '/f4.png' },
  { id: 5, name: 'Prof. Dharmik Vasiyani', role: 'Assistant Professor', img: '/f5.png' },
];

const students = [
  { roll: '23010101001', name: 'Aarav Patel', branch: 'CSE', spi: 9.1 },
  { roll: '23010101002', name: 'Diya Shah', branch: 'CSE', spi: 8.8 },
  { roll: '23010101003', name: 'Rohan Mehta', branch: 'IT', spi: 8.4 },
  { roll: '23010101004', name: 'Kavya Joshi', branch: 'CSE', spi: 9.4 },
];

const products = [
  { id: 'P101', name: 'Wireless Mouse', category: 'Accessories', price: 799 },
  { id: 'P102', name: 'Mechanical Keyboard', category: 'Accessories', price: 2499 },
  { id: 'P103', name: 'USB-C Hub', category: 'Peripherals', price: 1299 },
  { id: 'P104', name: '24" IPS Monitor', category: 'Displays', price: 11999 },
];

export default function Lab11() {
  const [tab, setTab] = useState('array');

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-success text-white d-flex justify-content-between align-items-center flex-wrap gap-2">
        <h5 className="mb-0">Lab 11: Using map() Method in ReactJS</h5>
        <div className="btn-group btn-group-sm">
          <button className={`btn ${tab === 'array' ? 'btn-light' : 'btn-outline-light'}`} onClick={() => setTab('array')}>1. Array</button>
          <button className={`btn ${tab === 'faculties' ? 'btn-light' : 'btn-outline-light'}`} onClick={() => setTab('faculties')}>2. Faculties</button>
          <button className={`btn ${tab === 'students' ? 'btn-light' : 'btn-outline-light'}`} onClick={() => setTab('students')}>3. Students</button>
          <button className={`btn ${tab === 'products' ? 'btn-light' : 'btn-outline-light'}`} onClick={() => setTab('products')}>4. Products</button>
        </div>
      </div>
      <div className="card-body">
        {tab === 'array' && (
          <div>
            <h6>1. Simple Array Elements using <code>.map()</code></h6>
            <ul className="list-group">
              {simpleNumbers.map((num, idx) => (
                <li key={idx} className="list-group-item d-flex justify-content-between">
                  <span>Index {idx}</span>
                  <strong>{num}</strong>
                </li>
              ))}
            </ul>
          </div>
        )}

        {tab === 'faculties' && (
          <div className="row g-3">
            {faculties.map((f) => (
              <div className="col-md-4 col-lg-3" key={f.id}>
                <div className="card h-100">
                  <img src={f.img} className="card-img-top" alt={f.name} style={{ height: '190px', objectFit: 'cover' }} />
                  <div className="card-body">
                    <h6 className="card-title mb-1">{f.name}</h6>
                    <p className="card-text text-muted small mb-0">{f.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'students' && (
          <table className="table table-bordered table-striped mb-0">
            <thead className="table-dark">
              <tr>
                <th>Enrollment</th>
                <th>Name</th>
                <th>Branch</th>
                <th>SPI</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.roll}>
                  <td>{s.roll}</td>
                  <td>{s.name}</td>
                  <td>{s.branch}</td>
                  <td>{s.spi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {tab === 'products' && (
          <div className="row g-3">
            {products.map((p) => (
              <div className="col-md-3" key={p.id}>
                <div className="card h-100 border-primary">
                  <div className="card-body">
                    <span className="badge bg-secondary mb-2">{p.category}</span>
                    <h6>{p.name}</h6>
                    <p className="fw-bold text-primary mb-0">₹{p.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
