import { useNavigate } from "react-router-dom";
// import BASE_URL from "../api";
function Navbar() {
  const navigate = useNavigate();

  return (
    <div style={styles.navbar}>
      <h2 style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
        TaskManager
      </h2>
    </div>
  );
}

const styles = {
  navbar: {
    padding: "15px 25px",
    background: "#1e293b",
    color: "white"
  }
};

export default Navbar;