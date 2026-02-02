import { useState, useEffect } from "react";
import { doc, updateDoc, onSnapshot } from "firebase/firestore";
import { db } from "../services/firebase";

export default function AdminOpdStatus({ hospitalId }) {
    const [status, setStatus] = useState("OPEN");
    const [dailyLimit, setDailyLimit] = useState("");
    const [issuedToday, setIssuedToday] = useState("");
    const [saving, setSaving] = useState(false);

    /* 🔄 Load OPD data in real-time */
    useEffect(() => {
        if (!hospitalId) return;

        const unsub = onSnapshot(doc(db, "hospitals", hospitalId), snap => {
            if (!snap.exists()) return;

            const opd = snap.data().opd || {};
            setStatus(opd.status || "OPEN");
            setDailyLimit(opd.daily_limit ?? "");
            setIssuedToday(opd.tokens_issued_today ?? "");
        });

        return () => unsub();
    }, [hospitalId]);

    const save = async () => {
        setSaving(true);

        await updateDoc(doc(db, "hospitals", hospitalId), {
            "opd.status": status,
            "opd.daily_limit": Number(dailyLimit),
            "opd.tokens_issued_today": Number(issuedToday)
        });

        setSaving(false);
        alert("OPD details updated ✅");
    };

    return (
        <div style={wrapper}>
            <h3 style={title}>OPD Status</h3>

            {/* 🔹 SIDE-BY-SIDE FIELDS */}
            <div style={row}>
                <div style={field}>
                    <label style={label}>OPD Status</label>
                    <select
                        value={status}
                        onChange={e => setStatus(e.target.value)}
                        style={input}
                    >
                        <option value="OPEN">Open</option>
                        <option value="CLOSED">Closed</option>
                    </select>
                </div>

                <div style={field}>
                    <label style={label}>Daily Token Limit</label>
                    <input
                        type="number"
                        value={dailyLimit}
                        onChange={e => setDailyLimit(e.target.value)}
                        style={input}
                    />
                </div>

                <div style={field}>
                    <label style={label}>Tokens Issued Today</label>
                    <input
                        type="number"
                        value={issuedToday}
                        onChange={e => setIssuedToday(e.target.value)}
                        style={input}
                    />
                </div>
            </div>

            {/* 🔹 BUTTON (NOT FULL WIDTH) */}
            <div style={buttonRow}>
                <button
                    onClick={save}
                    disabled={saving}
                    style={{
                        ...button,
                        opacity: saving ? 0.7 : 1
                    }}
                >
                    {saving ? "Updating..." : "Update OPD"}
                </button>
            </div>
        </div>
    );
}

/* ================= Styles ================= */

const wrapper = {
    display: "flex",
    flexDirection: "column",
    gap: 20
};

const title = {
    fontSize: 18,
    fontWeight: 600,
    color: "#111827"
};

const row = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 16
};

const field = {
    display: "flex",
    flexDirection: "column"
};

const label = {
    fontSize: 13,
    fontWeight: 500,
    marginBottom: 6,
    color: "#374151"
};

const input = {
    padding: "12px 14px",
    borderRadius: 10,
    border: "1px solid #d1d5db",
    fontSize: 14,
    background: "#fff"
};

const buttonRow = {
    display: "flex",
    justifyContent: "flex-start"
};

const button = {
    padding: "12px 28px",
    borderRadius: 10,
    border: "none",
    background: "#2563eb",
    color: "#fff",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer"
};