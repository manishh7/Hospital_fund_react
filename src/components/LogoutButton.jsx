import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        await signOut(auth);
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <button
            onClick={handleLogout}
            style={{
                background: "#d32f2f",
                color: "#fff",
                border: "none",
                padding: "10px 15px",
                borderRadius: "5px",
                cursor: "pointer"
            }}
        >
            🚪 Logout
        </button>
    );
}
