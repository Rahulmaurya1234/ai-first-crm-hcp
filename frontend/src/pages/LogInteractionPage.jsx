import LogInteractionForm from "../components/hcp/LogInteractionForm";
import ChatInteraction from "../components/hcp/ChatInteraction";

export default function LogInteractionPage() {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <LogInteractionForm />
      <ChatInteraction />
    </div>
  );
}
