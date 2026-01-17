import { useDispatch, useSelector } from "react-redux";
import { updateForm } from "../../redux/slices/interactionSlice";

export default function LogInteractionForm() {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.interaction.formData);

  const handleChange = (e) => {
    dispatch(updateForm({ [e.target.name]: e.target.value }));
  };

  return (
    <div className="card">
      <h3>Log Interaction</h3>

      <input
        name="hcpName"
        placeholder="HCP Name"
        onChange={handleChange}
      />

      <select name="interactionType" onChange={handleChange}>
        <option value="">Interaction Type</option>
        <option value="Meeting">Meeting</option>
        <option value="Call">Call</option>
      </select>

      <textarea
        name="topics"
        placeholder="Topics Discussed"
        rows="3"
        onChange={handleChange}
      />

      <select name="sentiment" onChange={handleChange}>
        <option value="">HCP Sentiment</option>
        <option value="Positive">Positive</option>
        <option value="Neutral">Neutral</option>
        <option value="Negative">Negative</option>
      </select>
    </div>
  );
}
