import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout';
import Dashboard from './pages/Dashboard';
import SkillAnalysis from './pages/SkillAnalysis';
import Roadmap from './pages/Roadmap';
import JobAlignment from './pages/JobAlignment';
import InterviewPrep from './pages/InterviewPrep';
import Chat from './pages/Chat';
import Login from './pages/Login';
import Register from './pages/Register';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const isAuthenticated = !!localStorage.getItem('token');
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        <Route path="/" element={
          <PrivateRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </PrivateRoute>
        } />
        
        <Route path="/analysis" element={
          <PrivateRoute>
            <Layout>
              <SkillAnalysis />
            </Layout>
          </PrivateRoute>
        } />

        <Route path="/roadmap" element={
          <PrivateRoute>
            <Layout>
              <Roadmap />
            </Layout>
          </PrivateRoute>
        } />

        <Route path="/jobs" element={
          <PrivateRoute>
            <Layout>
              <JobAlignment />
            </Layout>
          </PrivateRoute>
        } />

        <Route path="/interview" element={
          <PrivateRoute>
            <Layout>
              <InterviewPrep />
            </Layout>
          </PrivateRoute>
        } />

        <Route path="/chat" element={
          <PrivateRoute>
            <Layout>
              <Chat />
            </Layout>
          </PrivateRoute>
        } />
      </Routes>
    </Router>
  );
}
