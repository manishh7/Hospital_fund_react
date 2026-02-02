import AdminSpecializationEditor from "./AdminSpecializationEditor";

export default function AdminSpecializationsPanel({ hospitalId, specializations }) {
    if (!specializations) {
        return <p>No specializations data found</p>;
    }

    return (
        <div>
            {/* Column headers */}
            <div style={headerRow}>
                <span>Specialization</span>
                <span>Morning</span>
                <span>Evening</span>
                <span>Night</span>
                <span>Available Doctors</span>
                <span>Action</span>
            </div>

            {Object.entries(specializations).map(([name, data]) => (
                <AdminSpecializationEditor
                    key={name}
                    hospitalId={hospitalId}
                    specialization={name}
                    data={{
                        available: data.available ?? 0,
                        shifts: {
                            morning: data.shifts?.morning ?? 0,
                            evening: data.shifts?.evening ?? 0,
                            night: data.shifts?.night ?? 0
                        }
                    }}
                />
            ))}
        </div>
    );
}

const headerRow = {
    display: "grid",
    gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr",
    fontWeight: 600,
    marginBottom: 10,
    color: "#374151"
};