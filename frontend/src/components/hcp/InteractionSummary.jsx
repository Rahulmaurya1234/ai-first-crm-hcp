import { useSelector } from "react-redux";
import SentimentBadge from "./SentimentBadge";

export default function InteractionSummary() {
  const { formData, chatText } = useSelector(
    (state) => state.interaction
  );

  return (
    <div className="card" style={{ marginTop: "20px" }}>
      <h3>Interaction Preview</h3>

      <p><strong>HCP:</strong> {formData.hcpName}</p>
      <p><strong>Type:</strong> {formData.interactionType}</p>
      <p><strong>Topics:</strong> {formData.topics}</p>

      <p>
        <strong>Sentiment:</strong>{" "}
        <SentimentBadge sentiment={formData.sentiment} />
      </p>

      {chatText && (
        <>
          <hr />
          <p><strong>Chat Input:</strong></p>
          <p>{chatText}</p>
        </>
      )}
    </div>
  );
}
