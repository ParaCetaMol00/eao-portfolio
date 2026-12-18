import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import '../styles/registry.css';

const loadStudents = () => {
  try {
    return JSON.parse(localStorage.getItem('students')) || [];
  } catch {
    return [];
  }
};

export default function StudentRegistry() {
  useDocumentTitle('Student Registry');

  const [students, setStudents] = useState(loadStudents);
  const [form, setForm] = useState({ name: '', number: '', gender: '' });
  const [term, setTerm] = useState('');
  const [toast, setToast] = useState({ msg: '', show: false });
  const toastTimer = useRef(null);

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const showToast = (msg) => {
    clearTimeout(toastTimer.current);
    setToast({ msg, show: true });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 2500);
  };

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const add = () => {
    const name = form.name.trim();
    const number = form.number.trim();
    if (!name) return showToast('Please enter a name');
    if (!number) return showToast('Please enter a phone number');
    if (!form.gender) return showToast('Please select a gender');

    setStudents((list) => [...list, { name, number, gender: form.gender }]);
    setForm({ name: '', number: '', gender: '' });
    showToast(`${name} enrolled successfully`);
  };

  const remove = (student) => {
    setStudents((list) => list.filter((s) => s !== student));
    showToast(`${student.name} removed`);
  };

  const q = term.toLowerCase().trim();
  const visible = students.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.gender.toLowerCase().includes(q) ||
      String(s.number).includes(q)
  );

  return (
    <div className="registry">
      <header className="reg-header">
        <div className="header-eyebrow">Academic Records System</div>
        <h1>Student <span>Registry</span></h1>
        <Link to="/projects/js-mini" className="reg-back">← Back to JS Mini Projects</Link>
      </header>

      <main className="reg-main">
        <aside className="form-panel">
          <p className="panel-title">New Enrollment</p>

          <div className="field">
            <label htmlFor="name">Full Name</label>
            <input type="text" id="name" placeholder="Enter full name" value={form.name} onChange={update('name')} />
          </div>

          <div className="field">
            <label htmlFor="number">Phone Number</label>
            <input type="number" id="number" placeholder="Enter phone number" value={form.number} onChange={update('number')} />
          </div>

          <div className="field">
            <label htmlFor="gender">Gender</label>
            <select id="gender" value={form.gender} onChange={update('gender')}>
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Transgender">Transgender</option>
              <option value="Rather not say">Rather not say</option>
            </select>
          </div>

          <div className="divider"></div>

          <button type="button" className="btn-add" onClick={add}>Enroll Student</button>
        </aside>

        <div className="right-panel">
          <div className="search-wrap">
            <input
              type="text"
              id="search"
              placeholder="Search by name, gender, or number…"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
            />
          </div>

          <div className="table-wrap">
            <div className="table-header">
              <span className="table-header-title">Enrolled Students</span>
              <span className="record-count">{visible.length} Record{visible.length !== 1 ? 's' : ''}</span>
            </div>

            {visible.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">◈</div>
                <p>{students.length === 0 ? 'No students enrolled yet' : 'No students match your search'}</p>
              </div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Number</th>
                    <th>Gender</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((student, i) => (
                    <tr key={students.indexOf(student)}>
                      <td>{i + 1}</td>
                      <td>{student.name}</td>
                      <td>{student.number}</td>
                      <td>{student.gender}</td>
                      <td><button type="button" className="btn-delete" onClick={() => remove(student)}>Remove</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </main>

      <footer className="reg-footer">
        <span>Student Registry</span> — Academic Records Management
      </footer>

      <div className={`toast${toast.show ? ' show' : ''}`}>{toast.msg}</div>
    </div>
  );
}
