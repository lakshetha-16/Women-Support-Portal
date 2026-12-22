import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, CATEGORIES } from '../api.js';
const empty = { title: '', category: 'Rights', description: '', contactNumber: '', websiteLink: '' };
export default function ResourceForm() {
  const { id } = useParams(); // present only when editing
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(Boolean(id));
  const navigate = useNavigate();
  useEffect(() => {
    if (id) api(`/resources/${id}`).then(r => { setForm({ ...empty, ...r }); setLoading(false); })
      .catch(e => setError(e.message));
  }, [id]);
  const field = name => ({ value: form[name], onChange: e => setForm({ ...form, [name]: e.target.value }) });
  async function submit(e) {
    e.preventDefault();
    if (!form.title.trim()) return setError('Title is required');
    if (form.description.trim().length < 20) return setError('Description needs at least 20 characters');
    if (form.websiteLink && !/^https?:\/\/\S+\.\S+/.test(form.websiteLink))
      return setError('Website link must start with http:// or https://');
    try {
      await api(id ? `/resources/${id}` : '/resources', id ? 'PUT' : 'POST', form);
      navigate('/admin');
    } catch (err) { setError(err.message); }
  }
  if (loading) return <p>{error || 'Loading…'}</p>;
  return (
    <form onSubmit={submit} noValidate>
      <h1>{id ? 'Edit resource' : 'Add resource'}</h1>
      <label>Title<input {...field('title')} /></label>
      <label>Category<select {...field('category')}>
        {Object.entries(CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
      </select></label>
      <label>Description<textarea rows="5" {...field('description')} /></label>
      <label>Contact number (optional)<input {...field('contactNumber')} /></label>
      <label>Website link (optional)<input {...field('websiteLink')} /></label>
      {error && <p className="error">{error}</p>}
      <button>Save resource</button>
    </form>
  );
}
