import React, { useState, useEffect } from 'react';

const SEED_MOCK_FACULTIES = Array.from({ length: 15 }, (_, idx) => {
  const num = idx + 1;
  const imgs = ['/f1.png', '/f2.png', '/f3.png', '/f4.png', '/f5.png'];
  const names = [
    'Dr. Gopi Sanghani', 'Prof. Arjun Bala', 'Dr. Pradyumansinh Jadeja', 'Prof. Shruti Maniar', 'Prof. Dharmik Vasiyani',
    'Prof. Firoz Sherasiya', 'Prof. Dixita Kagathara', 'Prof. Swati Sharma', 'Prof. Mayur Padia', 'Prof. Maulik Trivedi',
    'Prof. Vaseem Ghada', 'Prof. Jayesh Vagadiya', 'Prof. Naimish Vadodariya', 'Prof. Madhuri Bhavsar', 'Prof. Krunal Vyas'
  ];
  return {
    id: String(num),
    FacultyID: `FAC${String(num).padStart(3, '0')}`,
    FacultyName: names[idx],
    FacultyExp: `${3 + (idx % 14)} Years`,
    FacultyImage: imgs[idx % imgs.length],
  };
});

export default function Lab16() {
  const [apiUrl, setApiUrl] = useState('');
  const [useLocalMock, setUseLocalMock] = useState(true);
  const [faculties, setFaculties] = useState(SEED_MOCK_FACULTIES);
  const [recordLimit, setRecordLimit] = useState(15);
  const [form, setForm] = useState({ FacultyID: '', FacultyName: '', FacultyExp: '', FacultyImage: '/f1.png' });
  const [editId, setEditId] = useState(null);
  const [status, setStatus] = useState('Using built-in 15-record MockAPI dataset (or connect your MockAPI.io URL above).');

  const fetchRemote = async (url) => {
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setFaculties(data);
      setStatus(`Loaded ${data.length} records from ${url}`);
    } catch (err) {
      setStatus(`Failed to fetch remote MockAPI: ${err.message}. Falling back to local mock mode.`);
      setUseLocalMock(true);
    }
  };

  useEffect(() => {
    if (!useLocalMock && apiUrl.trim()) {
      fetchRemote(apiUrl.trim());
    }
  }, [useLocalMock]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.FacultyID || !form.FacultyName || !form.FacultyExp) return;

    if (!useLocalMock && apiUrl.trim()) {
      const url = editId ? `${apiUrl.trim().replace(/\/$/, '')}/${editId}` : apiUrl.trim();
      const method = editId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        await fetchRemote(apiUrl.trim());
      }
    } else {
      if (editId) {
        setFaculties((prev) => prev.map((f) => (f.id === editId ? { ...form, id: editId } : f)));
        setStatus(`Updated ${form.FacultyName} in MockAPI store.`);
      } else {
        const newRec = { ...form, id: String(Date.now()) };
        setFaculties((prev) => [newRec, ...prev]);
        setStatus(`Created ${form.FacultyName} in MockAPI store.`);
      }
    }
    setForm({ FacultyID: '', FacultyName: '', FacultyExp: '', FacultyImage: '/f1.png' });
    setEditId(null);
  };

  const handleDelete = async (id) => {
    if (!useLocalMock && apiUrl.trim()) {
      await fetch(`${apiUrl.trim().replace(/\/$/, '')}/${id}`, { method: 'DELETE' });
      await fetchRemote(apiUrl.trim());
    } else {
      setFaculties((prev) => prev.filter((f) => f.id !== id));
      setStatus(`Deleted record ID ${id}.`);
    }
  };

  const visibleRecords = faculties.slice(0, recordLimit);

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-info text-dark d-flex justify-content-between align-items-center flex-wrap gap-2">
        <h5 className="mb-0">Lab 16: CRUD Operation on MockAPI (FacultyID, FacultyName, FacultyExp, FacultyImage)</h5>
        <div className="btn-group btn-group-sm">
          {[3, 8, 15].map((cnt) => (
            <button
              key={cnt}
              className={`btn ${recordLimit === cnt ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => setRecordLimit(cnt)}
            >
              Show {cnt} (Lab 16.{cnt === 3 ? 2 : cnt === 8 ? 3 : 4})
            </button>
          ))}
        </div>
      </div>

      <div className="card-body">
        <div className="row g-2 align-items-center mb-3">
          <div className="col-md-7">
            <input
              type="url"
              className="form-control form-control-sm"
              placeholder="Optional: Paste your https://<project>.mockapi.io/faculties URL"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
            />
          </div>
          <div className="col-md-5 d-flex gap-2">
            <button
              className="btn btn-sm btn-primary"
              disabled={!apiUrl.trim()}
              onClick={() => { setUseLocalMock(false); fetchRemote(apiUrl.trim()); }}
            >
              Connect Live MockAPI
            </button>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => { setUseLocalMock(true); setFaculties(SEED_MOCK_FACULTIES); setStatus('Reset to 15 built-in MockAPI records.'); }}
            >
              Use Built-in 15 Mock Records
            </button>
          </div>
        </div>

        <div className="alert alert-light border py-2 small mb-3">{status}</div>

        <form onSubmit={handleSave} className="row g-2 mb-4">
          <div className="col-md-2">
            <input
              className="form-control form-control-sm"
              placeholder="FacultyID"
              value={form.FacultyID}
              onChange={(e) => setForm({ ...form, FacultyID: e.target.value })}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              className="form-control form-control-sm"
              placeholder="FacultyName"
              value={form.FacultyName}
              onChange={(e) => setForm({ ...form, FacultyName: e.target.value })}
              required
            />
          </div>
          <div className="col-md-2">
            <input
              className="form-control form-control-sm"
              placeholder="FacultyExp"
              value={form.FacultyExp}
              onChange={(e) => setForm({ ...form, FacultyExp: e.target.value })}
              required
            />
          </div>
          <div className="col-md-3">
            <input
              className="form-control form-control-sm"
              placeholder="FacultyImage URL (/f1.png)"
              value={form.FacultyImage}
              onChange={(e) => setForm({ ...form, FacultyImage: e.target.value })}
            />
          </div>
          <div className="col-md-2 d-flex gap-1">
            <button type="submit" className="btn btn-success btn-sm w-100">{editId ? 'Update' : 'Add'}</button>
            {editId && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => { setEditId(null); setForm({ FacultyID: '', FacultyName: '', FacultyExp: '', FacultyImage: '/f1.png' }); }}
              >
                X
              </button>
            )}
          </div>
        </form>

        <div className="row g-3">
          {visibleRecords.map((f) => (
            <div className="col-md-4 col-lg-3" key={f.id}>
              <div className="card h-100">
                <img src={f.FacultyImage || '/f1.png'} className="card-img-top" alt={f.FacultyName} style={{ height: '160px', objectFit: 'cover' }} />
                <div className="card-body p-2">
                  <div className="small text-muted">{f.FacultyID}</div>
                  <h6 className="mb-1">{f.FacultyName}</h6>
                  <div className="small mb-2">Exp: {f.FacultyExp}</div>
                  <div className="d-flex gap-1">
                    <button
                      className="btn btn-warning btn-sm flex-fill"
                      onClick={() => {
                        setEditId(f.id);
                        setForm({ FacultyID: f.FacultyID, FacultyName: f.FacultyName, FacultyExp: f.FacultyExp, FacultyImage: f.FacultyImage });
                      }}
                    >
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm flex-fill" onClick={() => handleDelete(f.id)}>Delete</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
