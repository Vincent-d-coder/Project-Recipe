import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <div style={{
      width: "180px",
      background: "#fff",
      borderRight: "1px solid #ddd",
      padding: "15px"
    }}>
      <h4>Menu</h4>
      <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <NavLink to="/">Recipes</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
    </div>
  );
}

export default Sidebar;
