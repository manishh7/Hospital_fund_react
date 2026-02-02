import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../services/firebase";

export default function AdminUploadFundReport({ hospitalId }) {
    const [monthYear, setMonthYear] = useState(""); // yyyy-mm
    const [file, setFile] = useState(null);
    const [saving, setSaving] = useState(false);

    // 🔒 Disable future months
    const currentMonth = new Date().toISOString().slice(0, 7); // yyyy-mm

    const handleSubmit = async () => {
        if (!monthYear) {
            alert("Please select month and year");
            return;
        }

        if (!file) {
            alert("Please choose a PDF file");
            return;
        }

        if (file.type !== "application/pdf") {
            alert("Only PDF files are allowed");
            return;
        }

        const [year, month] = monthYear.split("-");

        try {
            setSaving(true);

            // ✅ Only mark status — PDF NOT stored
            await updateDoc(doc(db, "hospitals", hospitalId), {
                fund_report: {
                    uploaded: true,
                    month,
                    year,
                    uploaded_at: new Date().toISOString()
                }
            });

            alert("Report marked as uploaded ✅");

            setMonthYear("");
            setFile(null);
        } catch (err) {
            console.error(err);
            alert("Failed to update report");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div>
            <h3>📄 Fund Utilization Report</h3>

            <p style={{ color: "#555", marginBottom: 14 }}>
                Upload validation only (PDF not stored)
            </p>

            {/* ✅ Month + Year calendar */}
            <label style={label}>Month & Year</label>
            <input
                type="month"
                value={monthYear}
                max={currentMonth}   // 🔒 disables future months
                onChange={e => setMonthYear(e.target.value)}
                style={input}
            />

            {/* PDF validation only */}
            <label style={label}>PDF File</label>
            <input
                type="file"
                accept="application/pdf"
                onChange={e => setFile(e.target.files[0])}
                style={input}
            />

            <button
                onClick={handleSubmit}
                disabled={saving}
                style={{
                    ...button,
                    opacity: saving ? 0.6 : 1
                }}
            >
                {saving ? "Saving..." : "Mark Report as Uploaded"}
            </button>
        </div>
    );
}

/* ---------- styles ---------- */

const label = {
    fontSize: 13,
    fontWeight: 500,
    marginBottom: 6,
    display: "block"
};

const input = {
    width: "260px",
    marginBottom: 14,
    padding: "10px 12px",
    borderRadius: 8,
    border: "1px solid #d1d5db",
    fontSize: 14,
    display: "block"
};

const button = {
    padding: "10px 18px",
    borderRadius: 8,
    border: "none",
    background: "#2563eb",
    color: "#fff",
    cursor: "pointer"
};