import { Link, Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import ResourceList from './pages/ResourceList.jsx';
import ResourceDetails from './pages/ResourceDetails.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ResourceForm from './pages/ResourceForm.jsx';

const Private = ({ children }) => localStorage.getItem('token') ? children : <Navigate to="/admin/login" replace />;

export default function App() {
  const navigate = useNavigate();
  const loggedIn = localStorage.getItem('token');
  const logout = () => { localStorage.removeItem('token'); navigate('/'); };
  return (
    <>
      <nav>
        <Link to="/" className="brand">Women Support Portal</Link>
        <Link to="/resources">Resources</Link>
        <Link to={loggedIn ? '/admin' : '/admin/login'}>Admin</Link>
        {loggedIn && <button onClick={logout}>Log out</button>}
      </nav>
      <p className="urgent">In immediate danger? Call <a href="tel:112">112</a>. Women Helpline: <a href="tel:181">181</a>.</p>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/resources" element={<ResourceList />} />
          <Route path="/resources/:id" element={<ResourceDetails />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<Private><AdminDashboard /></Private>} />
          <Route path="/admin/add" element={<Private><ResourceForm key="add" /></Private>} />
          <Route path="/admin/edit/:id" element={<Private><ResourceForm key="edit" /></Private>} />
          <Route path="*" element={<h1>Page not found</h1>} />
        </Routes>
      </main>
    </>
  );
}
