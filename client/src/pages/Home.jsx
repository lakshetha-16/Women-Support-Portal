import { Link } from 'react-router-dom';
import { CATEGORIES } from '../api.js';
export default function Home() {
  return (
    <>
      <h1>Know your rights. Find help.</h1>
      <p>Information on women's rights, government schemes, helplines and support organizations. No login needed.</p>
      <div className="cards">
        {Object.entries(CATEGORIES).map(([key, label]) =>
          <Link key={key} to={`/resources?category=${key}`} className="card">{label}</Link>)}
      </div>
    </>
  );
}
