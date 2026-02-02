import { useEffect, useState } from "react";
import { db } from "../services/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function PublicFundReport({ hospital }) {
    const report = hospital?.fund_report;

    return (
        <div>
            <h3>📊 Fund Utilization Report</h3>

            {!report?.uploaded ? (
                <p style={{ color: "#c62828" }}>
                    ❌ Report not uploaded
                </p>
            ) : (
                <>
                    <p style={{ color: "#2e7d32", fontWeight: 600 }}>
                        ✅ Report Uploaded
                    </p>
                    <p>
                        <strong>Month:</strong> {report.month}/{report.year}
                    </p>
                </>
            )}
        </div>
    );
}

/* ---------- styles ---------- */

const card = {
    background: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 10,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
};

const link = {
    fontWeight: 700,
    color: "#2563eb"
};