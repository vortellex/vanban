import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store/authStore';
import Dashboard from './pages/Dashboard';
import ProjectBoard from './pages/ProjectBoard';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  const { token } = useAuthStore();

  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/project/:id" element={token ? <ProjectBoard /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;