import "./App.css";
import LogInteractionForm from "./components/hcp/LogInteractionForm";
import ChatInteraction from "./components/hcp/ChatInteraction";
import InteractionSummary from "./components/hcp/InteractionSummary";

function App() {
  return (
    <div className="app-container">
      <h1 className="title">AI-First CRM – HCP Interaction</h1>

      <div className="grid">
        <LogInteractionForm />
        <ChatInteraction />
      </div>

      <InteractionSummary />
    </div>
  );
}

export default App;
