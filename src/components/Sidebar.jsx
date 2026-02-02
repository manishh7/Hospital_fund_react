import { useEffect, useState } from "react";
import { getHospital } from "../services/hospitalService";
import LogoutButton from "./LogoutButton";

export default function Sidebar({ hospitals, selectedHospitalId, onSelect }) {
    const [data, setData] = useState(null);

    useEffect(() => {
        if (selectedHospitalId) {
            getHospital(selectedHospitalId).then(setData);
        }
    }, [selectedHospitalId]);

    if (!hospitals.length) return null;

    return (
        <div style={{
            width: "260px",
            padding: "15px",
            borderRight: "1px solid #ddd"
        }}>
            <h3>🏥 Hospital</h3>

            <select
                style={{ width: "100%" }}
                value={selectedHospitalId}
                onChange={e => onSelect(e.target.value)}
            >
                <option value="">Select Hospital</option>
                {hospitals.map(h => (
                    <option key={h.id} value={h.id}>
                        {h.name}
                    </option>
                ))}
            </select>

            {data && (
                <>
                    <hr />

                    <h4>👨‍⚕️ Doctors</h4>
                    <p>Available: {data.doctors?.available ?? 0}</p>
                    <p>On Leave: {data.doctors?.on_leave ?? 0}</p>

                    <hr />

                    <h4>💰 Funds</h4>
                    <p>Allocated: ₹{data.funds?.allocated ?? 0}</p>
                    <p>Used: ₹{data.funds?.used ?? 0}</p>
                    <p>Remaining: ₹{(data.funds?.allocated ?? 0) - (data.funds?.used ?? 0)}</p>
                </>
            )}

            <hr />
            <LogoutButton />

        </div>

    );
}
