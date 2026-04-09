import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SubmitProject from './pages/SubmitProject';
import ProjectList from './pages/ProjectList';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<ProjectList />} /> {/* Public */}

        {/* Protected routes */}
        <Route element={<PrivateRoute allowedRoles={['admin', 'supervisor']} />}>
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
        <Route element={<PrivateRoute allowedRoles={['student']} />}>
          <Route path="/submit" element={<SubmitProject />} />
        </Route>
      </Routes>
    </div>
  );
}
export default App;
