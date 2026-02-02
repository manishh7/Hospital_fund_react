export default function HospitalComparison({ hospitals }) {
    if (!hospitals || hospitals.length === 0) {
        return (
            <p style={{ color: "#777" }}>
                📉 No hospitals selected for comparison
            </p>
        );
    }

    return (
        <div>
            <h3 style={{ marginBottom: 16 }}>
                📊 Hospital Comparison
            </h3>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: 20
                }}
            >
                {hospitals.map(hospital => (
                    <HospitalCard
                        key={hospital.id}
                        hospital={hospital}
                    />
                ))}
            </div>
        </div>
    );
}

/* ---------------- Hospital Card ---------------- */

function HospitalCard({ hospital }) {
    // ✅ CORRECT OPD STATUS CHECK (matches Firestore)
    const isOpdOpen =
        hospital.opd?.status?.toLowerCase() === "open";

    return (
        <div
            style={{
                background: "#f8fafc",
                padding: 18,
                borderRadius: 14,
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
            }}
        >
            {/* Hospital Name */}
            <h4 style={{ marginBottom: 14 }}>
                🏥 {hospital.name || hospital.id}
            </h4>

            {/* Metrics */}
            <Metric
                label="🛏️ Beds"
                value={hospital.facilities?.beds}
            />
            <Metric
                label="🏥 ICU"
                value={hospital.facilities?.icu}
            />
            <Metric
                label="🫁 Ventilators"
                value={hospital.facilities?.ventilators}
            />
            <Metric
                label="👨‍⚕️ Doctors"
                value={hospital.doctors?.available}
            />

            {/* OPD Status */}
            <div style={{ marginTop: 12 }}>
                <span
                    style={{
                        padding: "6px 14px",
                        borderRadius: 14,
                        fontSize: 12,
                        fontWeight: 600,
                        background: isOpdOpen
                            ? "#e8f5e9"
                            : "#fdecea",
                        color: isOpdOpen
                            ? "#2e7d32"
                            : "#c62828"
                    }}
                >
                    {isOpdOpen ? "OPD OPEN" : "OPD CLOSED"}
                </span>
            </div>
        </div>
    );
}

/* ---------------- Metric Row ---------------- */

function Metric({ label, value }) {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
                fontSize: 14
            }}
        >
            <span>{label}</span>
            <strong>{value ?? 0}</strong>
        </div>
    );
}