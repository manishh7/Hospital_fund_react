export default function ResourceUtilization({ resources }) {
    if (!resources || Object.keys(resources).length === 0) {
        return (
            <p style={{ color: "#777" }}>
                📉 No resource utilization data available
            </p>
        );
    }

    return (
        <div>
            <h3 style={{ marginBottom: 16 }}>
                🏗️ Resource Utilization Details
            </h3>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: 20
                }}
            >
                <ResourceCard
                    icon="🛏️"
                    title="Beds"
                    amount={resources.beds_fund}
                />

                <ResourceCard
                    icon="🏥"
                    title="ICU"
                    amount={resources.icu_fund}
                />

                <ResourceCard
                    icon="⚙️"
                    title="Equipment"
                    amount={resources.equipment_fund}
                />
            </div>

            <small style={{ color: "#666", display: "block", marginTop: 12 }}>
                ℹ️ Displays actual funds utilized by the hospital.
            </small>
        </div>
    );
}

/* ---------------- Card Component ---------------- */

function ResourceCard({ icon, title, amount }) {
    return (
        <div
            style={{
                background: "#f8fafc",
                padding: 16,
                borderRadius: 12,
                boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
            }}
        >
            <h4 style={{ margin: "0 0 8px 0" }}>
                {icon} {title}
            </h4>

            <p
                style={{
                    margin: 0,
                    fontSize: 18,
                    fontWeight: 600
                }}
            >
                ₹ {amount ?? 0}
            </p>
        </div>
    );
}