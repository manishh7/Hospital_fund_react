export default function OpdStatus({ opd }) {
    if (!opd) return null;

    const status = opd.status || "Unknown";
    const isOpen = status.toLowerCase() === "open";

    return (
        <div style={{ marginBottom: "20px" }}>
            <h3 style={{
                color: isOpen ? "green" : "red",
                display: "flex",
                alignItems: "center",
                gap: "8px"
            }}>
                <span style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: isOpen ? "green" : "red",
                    display: "inline-block"
                }} />
                OPD {isOpen ? "OPEN" : "CLOSED"}
            </h3>


            <p><strong>Daily Token Limit:</strong> {opd.daily_limit ?? 0}</p>
            <p><strong>Tokens Issued Today:</strong> {opd.tokens_issued_today ?? 0}</p>
        </div>
    );
}