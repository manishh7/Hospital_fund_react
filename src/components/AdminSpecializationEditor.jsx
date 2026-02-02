import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import { useState } from "react";

export default function AdminSpecializationEditor({
    hospitalId,
    specialization,
    data = { shifts: { morning: 0, evening: 0, night: 0 } }
}) {
    const [state, setState] = useState({
        morning: data.shifts.morning,
        evening: data.shifts.evening,
        night: data.shifts.night
    });

    const availableDoctors =
        Number(state.morning) +
        Number(state.evening) +
        Number(state.night);

    const save = async () => {
        const ref = doc(db, "hospitals", hospitalId);
        const snap = await getDoc(ref);
        if (!snap.exists()) return;

        const hospital = snap.data();
        const today = new Date().toISOString().split("T")[0];

        const specs = { ...(hospital.doctor_specializations || {}) };

        specs[specialization] = {
            ...specs[specialization],
            available: availableDoctors, // ✅ AUTO
            shifts: {
                morning: state.morning,
                evening: state.evening,
                night: state.night
            },
            today: {
                date: today,
                shifts: {
                    morning: state.morning,
                    evening: state.evening,
                    night: state.night
                }
            }
        };

        // 🔁 Recalculate hospital-wide available doctors
        let hospitalAvailable = 0;
        Object.values(specs).forEach(s => {
            hospitalAvailable += Number(s.available || 0);
        });

        const totalDoctors = hospital.facilities?.doctors || 0;

        await updateDoc(ref, {
            doctor_specializations: specs,
            doctors: {
                available: hospitalAvailable,
                on_leave: totalDoctors - hospitalAvailable
            }
        });

        alert(`${specialization} updated ✅`);
    };

    return (
        <div style={row}>
            <strong>{specialization.toUpperCase()}</strong>

            {/* Morning */}
            <input
                type="number"
                value={state.morning}
                onChange={e =>
                    setState({ ...state, morning: +e.target.value })
                }
            />

            {/* Evening */}
            <input
                type="number"
                value={state.evening}
                onChange={e =>
                    setState({ ...state, evening: +e.target.value })
                }
            />

            {/* Night */}
            <input
                type="number"
                value={state.night}
                onChange={e =>
                    setState({ ...state, night: +e.target.value })
                }
            />

            {/* ✅ AUTO AVAILABLE */}
            <span style={{ fontWeight: 600, textAlign: "center" }}>
                Available Doctors: {availableDoctors}
            </span>

            <button onClick={save} style={saveBtn}>
                Save
            </button>
        </div>
    );
}

/* ---------- Styles ---------- */

const row = {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr 2fr 1fr",
    gap: 8,
    alignItems: "center",
    marginBottom: 12
};

const saveBtn = {
    padding: "6px 12px",
    borderRadius: 8,
    border: "none",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer"
};