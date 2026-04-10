import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TaskCard({ task, refreshTasks }) {
  const navigate = useNavigate();

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || "");
  const [dueDate, setDueDate] = useState(
    task.dueDate ? task.dueDate.split("T")[0] : ""
  );

  // DELETE
  const deleteTask = async () => {
    await fetch(`http://localhost:5007/tasks/${task._id}`, {
      method: "DELETE"
    });
    refreshTasks();
  };

  // UPDATE
  const updateTask = async () => {
    await fetch(`http://localhost:5007/tasks/${task._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        description,
        dueDate
      })
    });

    setEditing(false);
    refreshTasks();
  };

  //  COMPLETE
  const toggleComplete = async () => {
    await fetch(`http://localhost:5007/tasks/${task._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        completed: !task.completed
      })
    });

    refreshTasks();
  };

  return (
    <div style={styles.card}>
      {editing ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} style={styles.input} />
          <input value={description} onChange={(e) => setDescription(e.target.value)} style={styles.input} />
          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} style={styles.input} />

          <button onClick={updateTask} style={styles.saveBtn}>Save</button>
        </>
      ) : (
        <>
          <h3 onClick={() => navigate(`/tasks/${task._id}`)} style={{ cursor: "pointer" }}>
            {task.title}
          </h3>

          <p>{task.description}</p>

          <p  style={{
    ...styles.dueDate,
    background:
      task.dueDate && new Date(task.dueDate) < new Date()
        ? "#f8d7da"   // overdue (red)
        : "#d4edda",  // safe (green)
    color:
      task.dueDate && new Date(task.dueDate) < new Date()
        ? "#721c24"
        : "#155724"
  }}>
            Due:{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "No date"}
          </p>

          <p>
            Status: {task.completed ? "Completed" : "Pending"}
          </p>
          <div style={styles.actions}>
            <button onClick={toggleComplete} style={styles.btn}>
             {task.completed ? "Mark as Pending" : "Mark as Completed"}
            </button>

            <button onClick={() => setEditing(true)} style={styles.btn}>
              Edit
            </button>

            <button onClick={deleteTask} style={styles.deleteBtn}>
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  card: {
    background:  "linear-gradient(135deg, #f0f5f7, #bbdbe3, #6b9ba3)",
    padding: "15px",
    marginTop: "15px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  input: {
    display: "block",
    width: "100%",
    marginBottom: "10px",
    padding: "8px"
  },
  actions: {
    marginTop: "10px",
    display: "flex",
    gap: "10px"
  },
  dueDate: {
  display: "inline-block",
  padding: "6px 10px",
  borderRadius: "6px",
  background: "rgba(209, 238, 241, 0.7)",
  color: "#2f3358",
  fontSize: "13px",
  fontWeight: "550",
  marginBottom: "15px"
},
  btn: {
    padding: "5px 10px",
    background: "#3b82f6",
    color: "white",
    border: "none",
    borderRadius: "6px"
  },
  deleteBtn: {
    padding: "5px 10px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "6px"
  },
  saveBtn: {
    padding: "6px 12px",
    background: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "6px"
  }
};

export default TaskCard;