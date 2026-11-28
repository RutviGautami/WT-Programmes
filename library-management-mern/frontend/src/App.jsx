import React, { useState, useEffect } from 'react';

export default function App() {
  const [tab, setTab] = useState('books');
  const [stats, setStats] = useState({ totalBooks: 0, totalMembers: 0, activeIssues: 0, availableCopies: 0 });
  const [books, setBooks] = useState([]);
  const [members, setMembers] = useState([]);
  const [issues, setIssues] = useState([]);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');

  const [bookForm, setBookForm] = useState({ bookCode: '', title: '', author: '', category: '', totalCopies: 1 });
  const [editBookId, setEditBookId] = useState(null);
  const [memberForm, setMemberForm] = useState({ memberId: '', name: '', email: '', department: '' });
  const [issueForm, setIssueForm] = useState({ bookId: '', memberId: '', dueDate: '' });

  const loadAll = async (q = search) => {
    try {
      const [sRes, bRes, mRes, iRes] = await Promise.all([
        fetch('/api/stats'),
        fetch(`/api/books${q ? `?q=${encodeURIComponent(q)}` : ''}`),
        fetch('/api/members'),
        fetch('/api/issues'),
      ]);
      if (!bRes.ok) throw new Error('Backend API not reachable on port 4001');
      setStats(await sRes.json());
      setBooks(await bRes.json());
      setMembers(await mRes.json());
      setIssues(await iRes.json());
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    loadAll('');
  }, []);

  const saveBook = async (e) => {
    e.preventDefault();
    const url = editBookId ? `/api/books/${editBookId}` : '/api/books';
    const method = editBookId ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookForm),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error);
    setBookForm({ bookCode: '', title: '', author: '', category: '', totalCopies: 1 });
    setEditBookId(null);
    loadAll();
  };

  const deleteBook = async (id) => {
    await fetch(`/api/books/${id}`, { method: 'DELETE' });
    loadAll();
  };

  const saveMember = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/members', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(memberForm),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error);
    setMemberForm({ memberId: '', name: '', email: '', department: '' });
    loadAll();
  };

  const deleteMember = async (id) => {
    await fetch(`/api/members/${id}`, { method: 'DELETE' });
    loadAll();
  };

  const issueBook = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/issues', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(issueForm),
    });
    const data = await res.json();
    if (!res.ok) return setError(data.error);
    setIssueForm({ bookId: '', memberId: '', dueDate: '' });
    loadAll();
  };

  const returnBook = async (id) => {
    await fetch(`/api/issues/${id}/return`, { method: 'PUT' });
    loadAll();
  };

  return (
    <div className="container py-4">
      <h2 className="fw-bold mb-3">Library Management System (MERN — Labs 23 &amp; 24)</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-3 mb-4">
        <div className="col-md-3">
          <div className="card text-bg-primary"><div className="card-body"><h6>Total Book Titles</h6><h3>{stats.totalBooks}</h3></div></div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-success"><div className="card-body"><h6>Available Copies</h6><h3>{stats.availableCopies}</h3></div></div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-info"><div className="card-body"><h6>Members</h6><h3>{stats.totalMembers}</h3></div></div>
        </div>
        <div className="col-md-3">
          <div className="card text-bg-warning"><div className="card-body"><h6>Active Issues</h6><h3>{stats.activeIssues}</h3></div></div>
        </div>
      </div>

      <div className="btn-group mb-3">
        <button className={`btn ${tab === 'books' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setTab('books')}>Books Catalog</button>
        <button className={`btn ${tab === 'members' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setTab('members')}>Members</button>
        <button className={`btn ${tab === 'issues' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setTab('issues')}>Issue / Return</button>
      </div>

      {tab === 'books' && (
        <div className="card p-3 shadow-sm">
          <form onSubmit={saveBook} className="row g-2 mb-3">
            <div className="col-md-2"><input className="form-control form-control-sm" placeholder="Code" value={bookForm.bookCode} onChange={(e) => setBookForm({ ...bookForm, bookCode: e.target.value })} required /></div>
            <div className="col-md-3"><input className="form-control form-control-sm" placeholder="Title" value={bookForm.title} onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })} required /></div>
            <div className="col-md-2"><input className="form-control form-control-sm" placeholder="Author" value={bookForm.author} onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })} required /></div>
            <div className="col-md-2"><input className="form-control form-control-sm" placeholder="Category" value={bookForm.category} onChange={(e) => setBookForm({ ...bookForm, category: e.target.value })} required /></div>
            <div className="col-md-1"><input type="number" min="1" className="form-control form-control-sm" value={bookForm.totalCopies} onChange={(e) => setBookForm({ ...bookForm, totalCopies: Number(e.target.value) })} required /></div>
            <div className="col-md-2"><button type="submit" className="btn btn-primary btn-sm w-100">{editBookId ? 'Update' : 'Add Book'}</button></div>
          </form>

          <input
            className="form-control form-control-sm mb-3"
            placeholder="Search books by title..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); loadAll(e.target.value); }}
          />

          <table className="table table-bordered table-sm mb-0">
            <thead><tr><th>Code</th><th>Title</th><th>Author</th><th>Category</th><th>Available / Total</th><th>Actions</th></tr></thead>
            <tbody>
              {books.map((b) => (
                <tr key={b._id}>
                  <td>{b.bookCode}</td><td>{b.title}</td><td>{b.author}</td><td>{b.category}</td>
                  <td>{b.availableCopies} / {b.totalCopies}</td>
                  <td>
                    <button className="btn btn-warning btn-sm me-1" onClick={() => { setEditBookId(b._id); setBookForm(b); }}>Edit</button>
                    <button className="btn btn-danger btn-sm" onClick={() => deleteBook(b._id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'members' && (
        <div className="card p-3 shadow-sm">
          <form onSubmit={saveMember} className="row g-2 mb-3">
            <div className="col-md-2"><input className="form-control form-control-sm" placeholder="Member ID" value={memberForm.memberId} onChange={(e) => setMemberForm({ ...memberForm, memberId: e.target.value })} required /></div>
            <div className="col-md-3"><input className="form-control form-control-sm" placeholder="Name" value={memberForm.name} onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })} required /></div>
            <div className="col-md-3"><input type="email" className="form-control form-control-sm" placeholder="Email" value={memberForm.email} onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })} required /></div>
            <div className="col-md-2"><input className="form-control form-control-sm" placeholder="Dept" value={memberForm.department} onChange={(e) => setMemberForm({ ...memberForm, department: e.target.value })} required /></div>
            <div className="col-md-2"><button type="submit" className="btn btn-success btn-sm w-100">Add Member</button></div>
          </form>

          <table className="table table-bordered table-sm mb-0">
            <thead><tr><th>Member ID</th><th>Name</th><th>Email</th><th>Department</th><th>Action</th></tr></thead>
            <tbody>
              {members.map((m) => (
                <tr key={m._id}>
                  <td>{m.memberId}</td><td>{m.name}</td><td>{m.email}</td><td>{m.department}</td>
                  <td><button className="btn btn-danger btn-sm" onClick={() => deleteMember(m._id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'issues' && (
        <div className="card p-3 shadow-sm">
          <form onSubmit={issueBook} className="row g-2 mb-3">
            <div className="col-md-4">
              <select className="form-select form-select-sm" value={issueForm.bookId} onChange={(e) => setIssueForm({ ...issueForm, bookId: e.target.value })} required>
                <option value="">-- Select Available Book --</option>
                {books.filter((b) => b.availableCopies > 0).map((b) => (
                  <option key={b._id} value={b._id}>{b.bookCode} - {b.title} ({b.availableCopies} avail)</option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <select className="form-select form-select-sm" value={issueForm.memberId} onChange={(e) => setIssueForm({ ...issueForm, memberId: e.target.value })} required>
                <option value="">-- Select Member --</option>
                {members.map((m) => (
                  <option key={m._id} value={m._id}>{m.memberId} - {m.name}</option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <input type="date" className="form-control form-control-sm" value={issueForm.dueDate} onChange={(e) => setIssueForm({ ...issueForm, dueDate: e.target.value })} required />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary btn-sm w-100">Issue Book</button>
            </div>
          </form>

          <table className="table table-bordered table-sm mb-0">
            <thead><tr><th>Book</th><th>Member</th><th>Issue Date</th><th>Due Date</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {issues.map((rec) => (
                <tr key={rec._id}>
                  <td>{rec.book?.title}</td>
                  <td>{rec.member?.name} ({rec.member?.memberId})</td>
                  <td>{new Date(rec.issueDate).toLocaleDateString()}</td>
                  <td>{new Date(rec.dueDate).toLocaleDateString()}</td>
                  <td><span className={`badge ${rec.status === 'Issued' ? 'bg-warning text-dark' : 'bg-success'}`}>{rec.status}</span></td>
                  <td>
                    {rec.status === 'Issued' ? (
                      <button className="btn btn-success btn-sm" onClick={() => returnBook(rec._id)}>Return</button>
                    ) : (
                      <small className="text-muted">Returned {new Date(rec.returnDate).toLocaleDateString()}</small>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
