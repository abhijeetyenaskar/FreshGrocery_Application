import { Navigate } from "react-router-dom";
import { useAuth } from '../context/AuthContext';

const RoleBasedRoute = ({ role, children }) => {
    const { user, userLoading } = useAuth();
    if (!user && !userLoading) return <Navigate to={'/auth/login'} />
    if (user?.role !== role) return <Navigate to={"/"} />
    return children;
}

export default RoleBasedRoute