import { useDispatch, useSelector } from "react-redux";
import { updateChat } from "../../redux/slices/interactionSlice";

export default function ChatInteraction() {
  const dispatch = useDispatch();
  const chatText = useSelector((state) => state.interaction.chatText);

  return (
    <div className="card">
      <h3>AI Assistant</h3>

      <textarea
        rows="8"
        placeholder="Describe your interaction with the doctor..."
        value={chatText}
        onChange={(e) => dispatch(updateChat(e.target.value))}
      />

      <button style={{ marginTop: "10px" }}>
        Send to AI
      </button>
    </div>
  );
}
