import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

function ProtectedRoute({ adminOnly = false }) {

    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return Boolean(
            localStorage.getItem("token") &&
            localStorage.getItem("loggedInUser")
        );
    });

    const [role, setRole] = useState(() => {
        try {
            const user = JSON.parse(
                localStorage.getItem("loggedInUser")
            );

            return user?.role || null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        const checkAuth = () => {
            const token = localStorage.getItem("token");
            const savedUser = localStorage.getItem("loggedInUser");

            let user = null;

            try {
                user = savedUser ? JSON.parse(savedUser) : null;
            } catch {
                user = null;
            }

            setIsAuthenticated(Boolean(token && user));
            setRole(user?.role || null);
        };

        window.addEventListener("authChange", checkAuth);

        const interval = setInterval(checkAuth, 500);

        return () => {
            window.removeEventListener("authChange", checkAuth);
            clearInterval(interval);
        };
    }, []);

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && role !== "admin") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

export default ProtectedRoute;