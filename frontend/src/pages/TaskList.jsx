import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TaskCard from "../components/TaskCard";
import BASE_URL from "../api";
function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const navigate = useNavigate();

  const fetchTasks = async () => {
    const res = await fetch(`${BASE_URL}/tasks`);
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed === true;
    if (filter === "pending") return task.completed === false;
    return true;
  });

  return (
    <div style={styles.container}>
      
      <div style={styles.header}>
        <h2>All Tasks</h2>

        <button
          style={styles.createBtn}
          onClick={() => navigate("/create")}
        >
          + Create Task
        </button>
      </div>

      <div style={styles.filterContainer}>
        <label style={styles.label}>Filter Tasks:</label>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          style={styles.dropdown}
        >
          <option value="all">All Tasks</option>
          <option value="pending">Pending Tasks</option>
          <option value="completed">Completed Tasks</option>
        </select>
      </div>

      {filteredTasks.length > 0 ? (
        filteredTasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            refreshTasks={fetchTasks}
          />
        ))
      ) : (
        <p>No tasks found</p>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "20px"
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  createBtn: {
    padding: "8px 15px",
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },

  filterContainer: {
    marginTop: "15px",
    marginBottom: "15px",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },

  label: {
    fontWeight: "bold"
  },

  dropdown: {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    cursor: "pointer"
  }
};

export default TaskList;