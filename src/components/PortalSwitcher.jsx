import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PortalSwitcher() {
    const navigate = useNavigate();
    const location = useLocation();
    const user = JSON.parse(localStorage.getItem("user"));

    const [portal, setPortal] = useState("public"); // ✅ default

    // 🔁 Sync dropdown with current route
    useEffect(() => {
        if (
            location.pathname.startsWith("/govt-admin") ||
            location.pathname.startsWith("/hospital-admin") ||
            location.pathname.startsWith("/login")
        ) {
            setPortal("admin");
        } else {
            setPortal("public");
        }
    }, [location.pathname]);

    const handleChange = (e) => {
        const value = e.target.value;
        setPortal(value);

        if (value === "public") {
            navigate("/");
        }

        if (value === "admin") {
            if (user) {
                if (user.role === "govt_admin") {
                    navigate("/govt-admin");
                } else if (user.role === "hospital_admin") {
                    navigate("/hospital-admin");
                }
            } else {
                navigate("/login");
            }
        }
    };

    return (
        <select
            value={portal}          // ✅ CONTROLLED
            onChange={handleChange}
            style={{ padding: "6px 10px", borderRadius: 6 }}
        >
            <option value="public">🌍 Public Portal</option>
            <option value="admin">🔐 Admin Portal</option>
        </select>
    );
}