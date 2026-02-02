import { useEffect, useState } from "react";
import Select from "react-select";
import { doc, onSnapshot } from "firebase/firestore";

import { db } from "../services/firebase";
import { getHospitals } from "../services/hospitalService";
import { incrementUniquePublicUser } from "../services/analyticsService";

import Sidebar from "../components/Sidebar";
import PortalSwitcher from "../components/PortalSwitcher";
import OpdStatus from "../components/OpdStatus";
import FacilitiesStatus from "../components/FacilitiesStatus";
import DoctorSpecialization from "../components/DoctorSpecialization";
import ResourceUtilization from "../components/ResourceUtilization";
import HospitalComparison from "../components/HospitalComparison";
import PublicFundReport from "../components/PublicFundReport";

export default function PublicDashboard() {
    const [hospitals, setHospitals] = useState([]);
    const [selectedHospitalId, setSelectedHospitalId] = useState("");
    const [hospitalData, setHospitalData] = useState(null);

    const [compare, setCompare] = useState(false);
    const [compareSelection, setCompareSelection] = useState([]);

    /* ---------- Load hospitals list ---------- */
    useEffect(() => {
        getHospitals().then(setHospitals);
    }, []);

    /* ---------- Count unique public users ---------- */
    useEffect(() => {
        const user = localStorage.getItem("user");
        if (user) return;

        const visitorId = localStorage.getItem("publicVisitorId");
        if (!visitorId) {
            localStorage.setItem("publicVisitorId", crypto.randomUUID());
            incrementUniquePublicUser();
        }
    }, []);

    /* ---------- Auto-select first hospital ---------- */
    useEffect(() => {
        if (hospitals.length > 0 && !selectedHospitalId) {
            setSelectedHospitalId(hospitals[0].id);
        }
    }, [hospitals, selectedHospitalId]);

    /* ---------- Real-time hospital listener ---------- */
    useEffect(() => {
        if (!selectedHospitalId) {
            setHospitalData(null);
            return;
        }

        const unsub = onSnapshot(
            doc(db, "hospitals", selectedHospitalId),
            snap => {
                if (snap.exists()) {
                    setHospitalData({
                        id: snap.id,
                        ...snap.data()
                    });
                }
            }
        );

        return () => unsub();
    }, [selectedHospitalId]);

    /* ---------- react-select options ---------- */
    const hospitalOptions = hospitals.map(h => ({
        value: h.id,
        label: h.name || h.id
    }));

    /* ---------- Compare hospitals (safe mapping) ---------- */
    const hospitalsToCompare = compareSelection
        .map(sel => hospitals.find(h => h.id === sel.value))
        .filter(Boolean);

    return (
        <div style={{ display: "flex", minHeight: "100vh", background: "#f5f7fb" }}>
            <Sidebar
                hospitals={hospitals}
                selectedHospitalId={selectedHospitalId}
                onSelect={setSelectedHospitalId}
            />

            <div style={{ flex: 1, padding: "24px 32px" }}>
                {/* ---------- Header ---------- */}
                <div style={headerContainer}>
                    <div style={titleWrapper}>
                        <span style={titleIcon}>🌍</span>
                        <h1 style={titleText}>
                            Public Hospital Transparency Portal
                        </h1>
                    </div>
                    <PortalSwitcher />
                </div>

                {!selectedHospitalId && (
                    <div style={cardStyle}>
                        🏥 Please select a hospital from the sidebar
                    </div>
                )}

                {selectedHospitalId && (
                    <>
                        {/* ---------- Compare Toggle ---------- */}
                        <div style={cardStyle}>
                            <label>
                                <input
                                    type="checkbox"
                                    checked={compare}
                                    onChange={e => setCompare(e.target.checked)}
                                    style={{ marginRight: 8 }}
                                />
                                Compare Hospitals
                            </label>
                        </div>

                        {/* ---------- Compare Selection ---------- */}
                        {compare && (
                            <div style={cardStyle}>
                                <h4 style={{ marginBottom: 10 }}>
                                    📊 Select Hospitals to Compare
                                </h4>
                                <Select
                                    isMulti
                                    isSearchable
                                    options={hospitalOptions}
                                    value={compareSelection}
                                    onChange={setCompareSelection}
                                    placeholder="Type hospital name..."
                                />
                                {compareSelection.length > 0 &&
                                    compareSelection.length < 2 && (
                                        <p style={{ color: "#c62828", marginTop: 8 }}>
                                            ⚠️ Select at least 2 hospitals
                                        </p>
                                    )}
                            </div>
                        )}

                        {/* ---------- Comparison Result ---------- */}
                        {compare && compareSelection.length >= 2 && (
                            <div style={cardStyle}>
                                <HospitalComparison
                                    hospitals={hospitalsToCompare}
                                />
                            </div>
                        )}

                        {/* ---------- Single Hospital View ---------- */}
                        {!compare && hospitalData && (
                            <div style={{ display: "grid", gap: 20 }}>
                                <div style={cardStyle}>
                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns: "320px 1fr",
                                            gap: 24
                                        }}
                                    >
                                        <OpdStatus opd={hospitalData.opd} />
                                        <FacilitiesStatus
                                            facilities={hospitalData.facilities}
                                        />
                                    </div>
                                </div>

                                <div style={cardStyle}>
                                    <DoctorSpecialization
                                        specializations={
                                            hospitalData.doctor_specializations
                                        }
                                    />
                                </div>

                                <div style={cardStyle}>
                                    <ResourceUtilization
                                        resources={
                                            hospitalData.resource_allocation
                                        }
                                    />
                                </div>

                                <div style={cardStyle}>
                                    <PublicFundReport
                                        // hospitalId={selectedHospitalId}
                                        hospital={hospitalData}
                                    />
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}

/* ================= Styles ================= */

const cardStyle = {
    background: "#fff",
    padding: 20,
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    marginBottom: 20
};

const headerContainer = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    marginBottom: 20,
    background: "#ffffff",
    borderRadius: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
};

const titleWrapper = {
    display: "flex",
    alignItems: "center",
    gap: 10
};

const titleIcon = {
    fontSize: 28
};

const titleText = {
    margin: 0,
    fontSize: 22,
    fontWeight: 700,
    color: "#1f2937",
    letterSpacing: "0.3px"
};

