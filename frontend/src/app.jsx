// ============================================
//  App.jsx — Routing principal
// ============================================

import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute     from './components/PrivateRoute';

import Login     from './pages/Login';
import Register  from './pages/Register';
import Dashboard from './pages/Dashboard';
import Students  from './pages/Students';
import Courses   from './pages/Courses';
import Grades    from './pages/Grades';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"         element={<Navigate to="/login" />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/students"  element={<PrivateRoute><Students /></PrivateRoute>} />
          <Route path="/courses"   element={<PrivateRoute><Courses /></PrivateRoute>} />
          <Route path="/grades"    element={<PrivateRoute><Grades /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;