export default function DoctorSpecialization({ specializations }) {
    if (!specializations || Object.keys(specializations).length === 0) {
        return (
            <p style={{ color: "#777" }}>
                👨‍⚕️ No specialization data available
            </p>
        );
    }

    // Icons for shifts
    const shiftIcons = {
        morning: "🌅",
        evening: "🌙",
        night: "🌌"
    };

    // ✅ Fixed display order
    const SHIFT_ORDER = ["morning", "evening", "night"];

    return (
        <div>
            <h3 style={{ marginBottom: 16 }}>
                🩺 Doctor Availability by Specialization
            </h3>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                    gap: 20
                }}
            >
                {Object.entries(specializations).map(([spec, info]) => (
                    <div
                        key={spec}
                        style={{
                            background: "#f8fafc",
                            padding: 16,
                            borderRadius: 12,
                            boxShadow: "0 2px 6px rgba(0,0,0,0.08)"
                        }}
                    >
                        {/* Specialization Name */}
                        <h4 style={{ margin: "0 0 8px 0" }}>
                            🧠 {spec}
                        </h4>

                        {/* Total Available */}
                        <p style={{ margin: "6px 0", fontWeight: 600 }}>
                            Available: {info.available ?? 0}
                        </p>

                        {/* ✅ Ordered Shift Rendering */}
                        {SHIFT_ORDER.map(shift => {
                            const count = info.shifts?.[shift];
                            if (count == null) return null;

                            return (
                                <div
                                    key={shift}
                                    style={{
                                        fontSize: 14,
                                        marginTop: 4
                                    }}
                                >
                                    {shiftIcons[shift]}{" "}
                                    {shift.charAt(0).toUpperCase() +
                                        shift.slice(1)}
                                    : {count}
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
}