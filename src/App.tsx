import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ConnectionStatus from './components/UI/ConnectionStatus';

// Auth Pages
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';

// Main Pages
import Dashboard from './pages/Dashboard/Dashboard';
import RequestsPage from './pages/Requests/RequestsPage';

function App() {
  return (
    <AuthProvider>
      <ConnectionStatus />
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/requests" element={
            <ProtectedRoute roles={["ADMIN", "PATIENT"]}>
              <RequestsPage />
            </ProtectedRoute>
          } />

          {/* Placeholder routes for future pages */}
          <Route path="/donors" element={
            <ProtectedRoute roles={["ADMIN", "DONOR"]}>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/responses" element={
            <ProtectedRoute roles={["ADMIN", "DONOR"]}>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/matching" element={
            <ProtectedRoute roles={["DONOR", "ADMIN"]}>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/users" element={
            <ProtectedRoute roles={["ADMIN"]}>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/analytics" element={
            <ProtectedRoute roles={["ADMIN"]}>
              <Dashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/profile" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;