import React from "react";
import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">About</Link>
        </li>
        <li>
          <Link to="/signin">SignIn </Link>
        </li>

        <li>
          <Link to="/signup">SignUp</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
