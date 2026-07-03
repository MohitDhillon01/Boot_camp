import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "20px 60px",
        background: "#0d6efd",
      }}
    >
      <h2 style={{ color: "white" }}>
        TravelGo
      </h2>

      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Home
        </Link>

        <Link
          to="/destinations"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Destinations
        </Link>

        <Link
          to="/contact"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Contact
        </Link>

        <Link
          to="/login"
          style={{
            color: "white",
            textDecoration: "none",
          }}
        >
          Login
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;