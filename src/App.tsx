import { Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';
import AdminLogin from '@/pages/admin/Login';
import AdminDashboard from '@/pages/admin/Dashboard';
import AdminProjectForm from '@/pages/admin/ProjectForm';
import RequireAuth from '@/pages/admin/RequireAuth';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route element={<RequireAuth />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/projects/new" element={<AdminProjectForm />} />
        <Route path="/admin/projects/:id" element={<AdminProjectForm />} />
      </Route>
    </Routes>
  );
}
