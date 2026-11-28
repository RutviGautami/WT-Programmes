import React, { useState, useEffect } from 'react';

export default function App() {
  const [tab, setTab] = useState('mark');
  const [students, setStudents] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [report, setReport] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [subject, setSubject] = useState('2301CS303 - Web Technology');
  const [statusMap, setStatusMap] = useState({});
  const [studentForm, setStudentForm] = useState({ enrollmentNo: '', name: '', division: 'CSE-3A', semester: 3 });
  const [message, setMessage] = useState('');

  const loadData = async () => {
    try {
      const [stRes, seRes, rpRes] = await Promise.all([
        fetch('/api/students'),
        fetch('/api/attendance'),
        fetch('/api/attendance/report'),
      ]);
      const stData = await stRes.json();
      setStudents(stData);
      setSessions(await seRes.json());
      setReport(await rpRes.json());

      const initMap = {};
      stData.forEach((s) => { initMap[s._id] = 'Present'; });
      setStatusMap(initMap);
    } catch (err) {
      setMessage('Error connecting to backend (port 4002): ' + err.message);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const saveAttendance = async (e) => {
    e.preventDefault();
    const entries = students.map((s) => ({
      student: s._id,
      status: statusMap[s._id] || 'Present',
    }));
    const res = await fetch('/api/attendance', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date, subject, entries }),
    });
    if (res.ok) {
      setMessage(`Attendance saved for ${subject} on ${date}.`);
      loadData();
    }
  };

  const addStudent = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/students', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentForm),
    });
    if (res.ok) {
      setStudentForm({ enrollmentNo: '', name: '', division: 'CSE-3A', semester: 3 });
      loadData();
    }
  };

  const deleteStudent = async (id) => {
    await fetch(`/api/students/${id}`, { method: 'DELETE' });
    loadData();
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-3">Attendance Management System (MERN — Labs 25 &amp; 26)</h2>

      {message && <div className="alert alert-info py-2">{message}</div>}

      <div className="btn-group mb-3">
        <button className={`btn ${tab === 'mark' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setTab('mark')}>Mark Attendance</button>
        <button className={`btn ${tab === 'report' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setTab('report')}>Attendance Report</button>
        <button className={`btn ${tab === 'history' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setTab('history')}>Session History</button>
        <button className={`btn ${tab === 'students' ? 'btn-primary' : 'btn-outline-primary'}`} onClick={() => setTab('students')}>Manage Students</button>
      </div>

      {tab === 'mark' && (
        <div className="card p-3 shadow-sm">
          <form onSubmit={saveAttendance}>
            <div className="row g-2 mb-3">
              <div className="col-md-4">
                <label className="form-label small">Date</label>
                <input type="date" className="form-control form-control-sm" value={date} onChange={(e) => setDate(e.target.value)} required />
              </div>
              <div className="col-md-5">
                <label className="form-label small">Subject</label>
                <input type="text" className="form-control form-control-sm" value={subject} onChange={(e) => setSubject(e.target.value)} required />
              </div>
              <div className="col-md-3 d-flex align-items-end">
                <button type="submit" className="btn btn-success btn-sm w-100">Save Attendance</button>
              </div>
            </div>

            <table className="table table-bordered table-sm mb-0">
              <thead className="table-light">
                <tr><th>Enrollment No</th><th>Name</th><th>Division</th><th>Status</th></tr>
              </thead>
              <tbody>
                {students.map((s) => (
                  <tr key={s._id}>
                    <td>{s.enrollmentNo}</td>
                    <td>{s.name}</td>
                    <td>{s.division}</td>
                    <td>
                      <div className="btn-group btn-group-sm">
                        <button
                          type="button"
                          className={`btn ${statusMap[s._id] === 'Present' ? 'btn-success' : 'btn-outline-success'}`}
                          onClick={() => setStatusMap((m) => ({ ...m, [s._id]: 'Present' }))}
                        >
                          Present
                        </button>
                        <button
                          type="button"
                          className={`btn ${statusMap[s._id] === 'Absent' ? 'btn-danger' : 'btn-outline-danger'}`}
                          onClick={() => setStatusMap((m) => ({ ...m, [s._id]: 'Absent' }))}
                        >
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </form>
        </div>
      )}

      {tab === 'report' && (
        <div className="card p-3 shadow-sm">
          <h5>Student Attendance Percentage Report</h5>
          <table className="table table-bordered table-sm mb-0">
            <thead className="table-dark">
              <tr><th>Enrollment</th><th>Name</th><th>Total</th><th>Present</th><th>Absent</th><th>Percentage</th></tr>
            </thead>
            <tbody>
              {report.map((r) => (
                <tr key={r._id}>
                  <td>{r.enrollmentNo}</td>
                  <td>{r.name}</td>
                  <td>{r.totalClasses}</td>
                  <td>{r.presentClasses}</td>
                  <td>{r.absentClasses}</td>
                  <td>
                    <span className={`badge ${r.percentage >= 75 ? 'bg-success' : 'bg-danger'}`}>
                      {r.percentage}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'history' && (
        <div className="card p-3 shadow-sm">
          <h5>Saved Attendance Sessions</h5>
          {sessions.map((sess) => (
            <div key={sess._id} className="border rounded p-2 mb-2">
              <div className="fw-bold">{sess.date} — {sess.subject}</div>
              <div className="small text-muted">
                Present: {sess.entries.filter((e) => e.status === 'Present').length} / {sess.entries.length}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'students' && (
        <div className="card p-3 shadow-sm">
          <form onSubmit={addStudent} className="row g-2 mb-3">
            <div className="col-md-3"><input className="form-control form-control-sm" placeholder="Enrollment No" value={studentForm.enrollmentNo} onChange={(e) => setStudentForm({ ...studentForm, enrollmentNo: e.target.value })} required /></div>
            <div className="col-md-4"><input className="form-control form-control-sm" placeholder="Student Name" value={studentForm.name} onChange={(e) => setStudentForm({ ...studentForm, name: e.target.value })} required /></div>
            <div className="col-md-3"><input className="form-control form-control-sm" placeholder="Division" value={studentForm.division} onChange={(e) => setStudentForm({ ...studentForm, division: e.target.value })} required /></div>
            <div className="col-md-2"><button type="submit" className="btn btn-primary btn-sm w-100">Add Student</button></div>
          </form>

          <table className="table table-bordered table-sm mb-0">
            <thead><tr><th>Enrollment</th><th>Name</th><th>Division</th><th>Semester</th><th>Action</th></tr></thead>
            <tbody>
              {students.map((s) => (
                <tr key={s._id}>
                  <td>{s.enrollmentNo}</td><td>{s.name}</td><td>{s.division}</td><td>{s.semester}</td>
                  <td><button className="btn btn-danger btn-sm" onClick={() => deleteStudent(s._id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
