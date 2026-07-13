import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/">Home</Link>
      <Link to="/">About</Link>
      <Link to="/">News</Link>
      <Link to="/quiz">Quiz</Link>
      <Link to="/">Contact</Link>
    </nav>
  );
}

export default Navbar;