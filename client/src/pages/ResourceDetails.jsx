import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api.js';
export default function ResourceDetails() {
  const { id } = useParams();
  const [r, setR] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => { api(`/resources/${id}`).then(setR).catch(e => setError(e.message)); }, [id]);
  if (error) return <p className="error">{error}</p>;
  if (!r) return <p>Loading…</p>;
  return (
    <article>
      <Link to="/resources">Back to resources</Link>
      <h1>{r.title}</h1>
      <p><b>{CATEGORIES[r.category]}</b></p>
      <p>{r.description}</p>
      {r.contactNumber && <p>Contact: <a href={`tel:${r.contactNumber}`}>{r.contactNumber}</a></p>}
      {r.websiteLink && <p><a href={r.websiteLink} target="_blank" rel="noreferrer">Visit website</a></p>}
      <small>Added on {new Date(r.dateAdded).toLocaleDateString('en-IN')}</small>
    </article>
  );
}
