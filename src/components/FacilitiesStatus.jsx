export default function FacilitiesStatus({ facilities }) {
    if (!facilities) {
        return <p style={{ color: "#777" }}>🏥 Facility data not available</p>;
    }

    return (
        <div style={{ height: "100%" }}>
            <h3 style={{ marginBottom: 16 }}>
                🏥 Facility Availability
            </h3>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
                    gap: 40
                }}
            >
                <FacilityCard
                    icon="🛏️"
                    label="Beds"
                    value={facilities.beds}
                    type="beds"
                />
                <FacilityCard
                    icon="🏥"
                    label="ICU"
                    value={facilities.icu}
                    type="icu"
                />
                <FacilityCard
                    icon="🫁"
                    label="Ventilators"
                    value={facilities.ventilators}
                    type="ventilators"
                />
            </div>
        </div>
    );
}

/* ---------------- Thresholds ---------------- */

const THRESHOLDS = {
    beds: { low: 20, critical: 10 },
    icu: { low: 5, critical: 2 },
    ventilators: { low: 5, critical: 2 }
};

/* ---------------- Square Card ---------------- */

function FacilityCard({ icon, label, value = 0, type }) {
    const status =
        value <= THRESHOLDS[type].critical
            ? "critical"
            : value <= THRESHOLDS[type].low
                ? "low"
                : "ok";

    const styles = {
        ok: {
            border: "2px solid #2e7d32",
            background: "#e8f5e9"
        },
        low: {
            border: "2px solid #f9a825",
            background: "#fffde7"
        },
        critical: {
            border: "2px solid #c62828",
            background: "#fdecea"
        }
    };

    return (
        <div
            style={{
                aspectRatio: "1 / 1",
                borderRadius: 14,
                padding: 16,
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                minWidth: 0,              // 🔑 prevents overflow
                ...styles[status]
            }}
        >
            <div style={{ fontSize: 20, fontWeight: 700 }}>
                {icon} {label}
            </div>

            <div
                style={{
                    fontSize: 30,
                    fontWeight: 700,
                    margin: "10px 0"
                }}
            >
                {value}
            </div>

            <small>
                {status === "ok" && "🟢 Normal"}
                {status === "low" && "🟡 Low"}
                {status === "critical" && "🔴 Critical"}
            </small>
        </div>
    );
}

