import { useState, useEffect } from "react";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebase";

import PortalSwitcher from "../components/PortalSwitcher";
import LogoutButton from "../components/LogoutButton";
import AdminUploadFundReport from "../components/AdminUploadFundReport";
import AdminOpdStatus from "../components/AdminOpdStatus";
import AdminDoctorsAvailability from "../components/AdminDoctorsAvailability";
import AdminSpecializationsPanel from "../components/AdminSpecializationsPanel";

import { allocateResources } from "../services/hospitalService";

export default function HospitalAdmin() {
    const user = JSON.parse(localStorage.getItem("user"));
    const hospitalId = user?.hospital_id;

    /* ---------- Access Control ---------- */
    if (!user || user.role !== "hospital_admin") {
        return <div style={unauthorizedStyle}>🚫 Unauthorized access</div>;
    }

    /* ---------- Resource Allocation ---------- */
    const [beds, setBeds] = useState("");
    const [icu, setIcu] = useState("");
    const [equip, setEquip] = useState("");
    const [confirm, setConfirm] = useState(false);

    /* ---------- Doctor Specializations ---------- */
    const [specializations, setSpecializations] = useState(null);

    /* ---------- REAL-TIME HOSPITAL LISTENER ---------- */
    useEffect(() => {
        if (!hospitalId) return;

        const unsub = onSnapshot(
            doc(db, "hospitals", hospitalId),
            snap => {
                if (snap.exists()) {
                    setSpecializations(
                        snap.data().doctor_specializations || {}
                    );
                }
            }
        );

        return () => unsub();
    }, [hospitalId]);

    /* ---------- Resource Allocation Handler ---------- */
    const handleAllocate = async () => {
        if (!confirm) {
            alert("Please confirm allocation");
            return;
        }

        const result = await allocateResources(
            hospitalId,
            Number(beds || 0),
            Number(icu || 0),
            Number(equip || 0)
        );

        if (result !== "SUCCESS") {
            alert(result);
            return;
        }

        alert("Resources allocated successfully");

        setBeds("");
        setIcu("");
        setEquip("");
        setConfirm(false);
    };

    return (
        <div style={page}>
            {/* ---------- Header ---------- */}
            <div style={headerStyle}>
                <h2>🏥 Hospital Admin Dashboard</h2>
                <div style={{ display: "flex", gap: 10 }}>
                    <PortalSwitcher />
                    <LogoutButton />
                </div>
            </div>

            <div style={divider} />

            <div style={container}>
                <div style={cardsWrapper}>

                    {/* ---------- Allocate Resources ---------- */}
                    <AdminCard title="Allocate Resources" icon="📦">
                        <div style={formGrid}>
                            <InputField label="Beds Allocation" value={beds} onChange={setBeds} />
                            <InputField label="ICU Allocation" value={icu} onChange={setIcu} />
                            <InputField label="Equipment Allocation" value={equip} onChange={setEquip} />
                        </div>

                        <label style={{ marginTop: 16, display: "block" }}>
                            <input
                                type="checkbox"
                                checked={confirm}
                                onChange={e => setConfirm(e.target.checked)}
                                style={{ marginRight: 8 }}
                            />
                            I confirm that the above allocation is correct
                        </label>

                        <button
                            onClick={handleAllocate}
                            style={confirm ? buttonStyle : disabledButton}
                            disabled={!confirm}
                        >
                            Allocate Resources
                        </button>
                    </AdminCard>

                    {/* ---------- OPD + Doctors ---------- */}
                    <div style={twoColumnGrid}>
                        <AdminCard>
                            <AdminOpdStatus hospitalId={hospitalId} />
                        </AdminCard>

                        {/* <AdminCard>
                            <AdminDoctorsAvailability hospitalId={hospitalId} />
                        </AdminCard> */}
                    </div>

                    {/* ---------- Doctor Specializations ---------- */}
                    <AdminCard title="Doctor Specializations" icon="👨‍⚕️">
                        <AdminSpecializationsPanel
                            hospitalId={hospitalId}
                            specializations={specializations}
                        />
                    </AdminCard>

                    {/* ---------- Fund Upload ---------- */}
                    <AdminCard>
                        <AdminUploadFundReport hospitalId={hospitalId} />
                    </AdminCard>

                </div>
            </div>
        </div>
    );
}

/* ================= Reusable Components ================= */

function AdminCard({ title, icon, children }) {
    return (
        <div style={cardStyle}>
            {title && <h3 style={{ marginBottom: 16 }}>{icon} {title}</h3>}
            {children}
        </div>
    );
}

function InputField({ label, value, onChange }) {
    return (
        <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={{ fontSize: 13, marginBottom: 6 }}>{label}</label>
            <input
                type="number"
                min={0}
                value={value}
                placeholder="Enter number"
                onChange={e => onChange(e.target.value)}
                style={inputStyle}
            />
        </div>
    );
}

/* ================= Styles ================= */

const page = {
    minHeight: "100vh",
    background: "#f5f7fb",
    padding: 24
};

const container = {
    maxWidth: 1200,
    margin: "0 auto"
};

const cardsWrapper = {
    marginTop: 24,
    display: "flex",
    flexDirection: "column",
    gap: 28
};

const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
};

const divider = {
    height: 1,
    background: "#ddd",
    margin: "16px 0 24px"
};

const twoColumnGrid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
    gap: 24
};

const cardStyle = {
    background: "#fff",
    padding: 24,
    borderRadius: 14,
    boxShadow: "0 6px 20px rgba(0,0,0,0.06)"
};

const formGrid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 16
};

const inputStyle = {
    padding: "12px 14px",
    borderRadius: 10,
    border: "1px solid #d0d7de",
    fontSize: 14
};

const buttonStyle = {
    marginTop: 20,
    padding: "12px 20px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontSize: 14,
    cursor: "pointer"
};

const disabledButton = {
    ...buttonStyle,
    background: "#9bbce0",
    cursor: "not-allowed"
};

const unauthorizedStyle = {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: 18,
    background: "#fbeaea",
    color: "#b00020"
};