import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../services/firebase";

export default function AdminDoctorsAvailability({ hospitalId }) {
    const [available, setAvailable] = useState("");
    const [onLeave, setOnLeave] = useState("");

    const save = async () => {
        await updateDoc(doc(db, "hospitals", hospitalId), {
            doctors_availability: {
                available: Number(available || 0),
                on_leave: Number(onLeave || 0)
            }
        });

        alert("Doctors availability updated");
    };

    return (
        <div style={wrapper}>
            <div style={grid}>
                <div style={field}>
                    <label style={label}>Available Doctors</label>
                    <input
                        type="number"
                        min={0}
                        value={available}
                        placeholder="Enter number"
                        onChange={e => setAvailable(e.target.value)}
                        style={input}
                    />
                </div>

                <div style={field}>
                    <label style={label}>Doctors on Leave</label>
                    <input
                        type="number"
                        min={0}
                        value={onLeave}
                        placeholder="Enter number"
                        onChange={e => setOnLeave(e.target.value)}
                        style={input}
                    />
                </div>
            </div>

            <div style={actions}>
                <button onClick={save} style={button}>
                    Save Changes
                </button>
            </div>
        </div>
    );
}

/* ------------------ Styles ------------------ */

const wrapper = {
    display: "flex",
    flexDirection: "column",
    gap: 20
};

const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 24
};

const field = {
    display: "flex",
    flexDirection: "column"
};

const label = {
    fontSize: 13,
    fontWeight: 500,
    marginBottom: 6,
    color: "#374151"
};

const input = {
    padding: "14px 16px",
    borderRadius: 12,
    border: "1px solid #d1d5db",
    fontSize: 15
};

const actions = {
    marginTop: 8
};

const button = {
    padding: "14px 26px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    fontSize: 15,
    cursor: "pointer"
};