import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import BASE_URL from "../api";
function TaskDetail() {
  const { id } = useParams();

  const [task, setTask] = useState(null);

  useEffect(() => {
    fetch(`${BASE_URL}/tasks/${id}`)
      .then((res) => res.json())
      .then((data) => setTask(data));
  }, [id]);

  if (!task) return <p>Loading...</p>;

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>{task.title}</h2>
        <p>{task.description}</p>

        <p>
          Due Date:{" "}
          {task.dueDate
            ? new Date(task.dueDate).toLocaleDateString()
            : "None"}
        </p>

        <p>Status: {task.completed ? "Completed" : "Pending"}</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#e7f1f1"
  },
  card: {
    padding: "30px",
    borderRadius: "12px",
    background: "white",
    width: "90%",
    maxWidth: "500px"
  }
};

export default TaskDetail;