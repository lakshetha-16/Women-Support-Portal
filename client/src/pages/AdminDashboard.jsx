import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, CATEGORIES } from '../api.js';
export default function AdminDashboard() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState('');
  useEffect(() => { api('/resources').then(setItems).catch(e => setError(e.message)); }, []);
  async function remove(r) {
    if (!window.confirm(`Delete "${r.title}"?`)) return;
    try {
      await api(`/resources/${r._id}`, 'DELETE');
      setItems(list => list.filter(x => x._id !== r._id));
    } catch (e) { setError(e.message); }
  }
  return (
    <>
      <h1>Admin dashboard</h1>
      <Link to="/admin/add">Add resource</Link>
      {error && <p className="error">{error}</p>}
      <div className="scroll">
        <table>
          <thead><tr><th>Title</th><th>Category</th><th>Contact</th><th>Actions</th></tr></thead>
          <tbody>{items.map(r =>
            <tr key={r._id}>
              <td>{r.title}</td><td>{CATEGORIES[r.category]}</td><td>{r.contactNumber}</td>
              <td><Link to={`/admin/edit/${r._id}`}>Edit</Link> <button onClick={() => remove(r)}>Delete</button></td>
            </tr>)}
          </tbody>
        </table>
      </div>
    </>
  );
}
