import { useEffect, useState } from "react";
import PortalSwitcher from "../components/PortalSwitcher";
import LogoutButton from "../components/LogoutButton";
import { getHospitals, allocateFunds } from "../services/hospitalService";

export default function GovtAdmin() {
    const user = JSON.parse(localStorage.getItem("user"));
    const [hospitals, setHospitals] = useState([]);
    const [hospitalId, setHospitalId] = useState("");
    const [amount, setAmount] = useState(0);

    useEffect(() => {
        getHospitals().then(setHospitals);
    }, []);

    if (!user || user.role !== "govt_admin") {
        return <p>🚫 Unauthorized access</p>;
    }

    const handleAllocate = async () => {
        if (!hospitalId || amount <= 0) {
            alert("Select hospital and enter valid amount");
            return;
        }

        try {
            await allocateFunds(hospitalId, amount);
            alert("Funds allocated successfully ✅");
            setAmount(0);
        } catch (err) {
            alert("Error allocating funds");
        }
    };

    return (
        <div style={{ padding: 20 }}>
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}>
                <h2>🏛 Government Admin Dashboard</h2>
                <div style={{ display: "flex", gap: 10 }}>
                    <PortalSwitcher />
                    <LogoutButton />
                </div>
            </div>

            <hr />

            <h3>Allocate Funds to Hospital</h3>

            <select
                value={hospitalId}
                onChange={e => setHospitalId(e.target.value)}
            >
                <option value="">Select Hospital</option>
                {hospitals.map(h => (
                    <option key={h.id} value={h.id}>
                        {h.name}
                    </option>
                ))}
            </select>

            <br /><br />

            <input
                type="number"
                placeholder="Amount (₹)"
                value={amount}
                onChange={e => setAmount(Number(e.target.value))}
            />

            <br /><br />

            <button onClick={handleAllocate}>
                Allocate Funds
            </button>
        </div>
    );
}