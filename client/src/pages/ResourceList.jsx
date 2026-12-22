import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api.js';
export default function ResourceList() {
  const [items, setItems] = useState(null);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || '';
  useEffect(() => { api('/resources').then(setItems).catch(e => setError(e.message)); }, []);
  if (error) return <p className="error">{error}</p>;
  if (!items) return <p>Loading…</p>;
  const shown = items.filter(r => (!category || r.category === category) &&
    r.title.toLowerCase().includes(search.trim().toLowerCase()));
  return (
    <>
      <h1>Resources</h1>
      <input placeholder="Search by title" aria-label="Search by title" value={search} onChange={e => setSearch(e.target.value)} />
      <select aria-label="Category" value={category} onChange={e => setParams(e.target.value ? { category: e.target.value } : {})}>
        <option value="">All categories</option>
        {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select>
      {shown.length === 0 && <p>No resources match. Try another word or category.</p>}
      <div className="cards">
        {shown.map(r =>
          <Link key={r._id} to={`/resources/${r._id}`} className="card">
            {r.title}<small>{CATEGORIES[r.category]}</small>
          </Link>)}
      </div>
    </>
  );
}
