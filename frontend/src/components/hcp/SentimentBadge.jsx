export default function SentimentBadge({ sentiment }) {
  if (!sentiment) return null;

  const colors = {
    Positive: "#16a34a",
    Neutral: "#f59e0b",
    Negative: "#dc2626",
  };

  return (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: "600",
        color: "white",
        backgroundColor: colors[sentiment] || "#6b7280",
      }}
    >
      {sentiment}
    </span>
  );
}
