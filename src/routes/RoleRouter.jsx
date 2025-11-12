import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RoleRouter(){
  const { profile, loading } = useAuth();
  if (loading) return null;
  if (!profile || !profile.role) return <Navigate to="/student" replace />;
  if (profile.role === 'admin') return <Navigate to="/admin" replace />;
  if (profile.role === 'staff') return <Navigate to="/staff" replace />;
  return <Navigate to="/student" replace />;
}
