import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../services/firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        try {
            // 1️ Firebase Auth
            const userCred = await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            const uid = userCred.user.uid;

            // 2 Fetch role from Firestore
            const userDoc = await getDoc(doc(db, "users", uid));

            if (!userDoc.exists()) {
                throw new Error("User role not assigned");
            }

            const userData = userDoc.data();

            // 3 Store session
            localStorage.setItem(
                "user",
                JSON.stringify({
                    uid,
                    role: userData.role,
                    hospital_id: userData.hospital_id || null,
                })
            );

            // 4 Role-based redirect
            if (userData.role === "govt_admin") {
                navigate("/govt-admin");
            } else if (userData.role === "hospital_admin") {
                navigate("/hospital-admin");
            } else {
                navigate("/");
            }
        } catch (err) {
            setError(err.message || "Login failed");
        }
    };

    return (
        <div style={{
            maxWidth: "400px",
            margin: "100px auto",
            padding: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px"
        }}>

            <h2>🔐 Login</h2>

            <form onSubmit={handleLogin}>
                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    style={{ width: "100%", marginBottom: "10px" }}
                />

                <label>Password</label>
                <input
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                    style={{ width: "100%", marginBottom: "10px" }}
                />

                {error && (
                    <p style={{ color: "red" }}>{error}</p>
                )}

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px",
                        backgroundColor: "#1976d2",
                        color: "#fff",
                        border: "none",
                        borderRadius: "4px"
                    }}
                >
                    Login
                </button>
                <button
                    type="button"
                    onClick={() => navigate("/")}
                    style={{
                        width: "100%",
                        padding: "10px",
                        marginTop: "10px",
                        backgroundColor: "transparent",
                        color: "#1976d2",
                        border: "1px solid #1976d2",
                        borderRadius: "4px",
                        cursor: "pointer"
                    }}
                >
                    🌍 Back to Public Dashboard
                </button>
            </form>
        </div>
    );
}
