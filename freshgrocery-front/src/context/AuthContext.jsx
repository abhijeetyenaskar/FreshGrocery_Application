import { createContext, useContext, useLayoutEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import FreshGroceryLoader from "../components/FreshGroceryLoader";
import { useAuthValidation } from '../hooks/auth/useAuthValidation';
import { useLoginMutation } from '../hooks/auth/useLoginMutation';
import { useLogoutMutation } from '../hooks/auth/useLogoutMutation';
import { useSignupMutation } from '../hooks/auth/useSignupMutation';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [wait, setWait] = useState({
        auth: false, logout: false
    });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { data: user, isLoading: userLoading } = useAuthValidation();

    const loginMutation = useLoginMutation(setWait);
    const signupMutation = useSignupMutation(setWait);
    const logoutMutation = useLogoutMutation(setWait);

    const auth = useMemo(() => ({
        user, userLoading, login: loginMutation.mutateAsync, signup: signupMutation.mutateAsync, logout: logoutMutation.mutateAsync, wait, setWait, navigate
    }), [user, loginMutation, signupMutation, logoutMutation, wait, setWait])


    useLayoutEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 5000);
    }, [])

    if (loading) {
        return <FreshGroceryLoader
            title="Fetching Fresh Vegetables"
            subtitle="From local farms to your doorstep"
            showProgress={true}
        />
    }

    return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext);
