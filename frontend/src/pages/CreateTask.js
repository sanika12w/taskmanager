import { useNavigate } from "react-router-dom";
import CreateTaskForm from "../components/CreateTaskForm";

function CreateTask() {
  const navigate = useNavigate();

  return (
    <CreateTaskForm onSuccess={() => navigate("/")} />
  );
}

export default CreateTask;