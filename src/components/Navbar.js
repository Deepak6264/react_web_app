import React from "react";
import Logo from "../assets/pizzaLogo.png";
import { Link } from "react-router-dom";
import ReorderIcon from "@material-ui/icons/Reorder";
import ShoppingCartIcon from "@material-ui/icons/ShoppingCart";
import "../styles/Navbar.css";

function Navbar({ cart = [] }) {
  const [openLinks, setOpenLinks] = React.useState(false);

  const toggleNavbar = () => setOpenLinks(!openLinks);

  return (
    <div className="navbar">
      <div className="leftSide" id={openLinks ? "open" : "close"}>
        <img src={Logo} alt="Logo" />
        <div className="hiddenLinks">
          <Link to="/"> Home </Link>
          <Link to="/menu"> Menu </Link>
          <Link to="/about"> About </Link>
          <Link to="/contact"> Contact </Link>
        </div>
      </div>

      <div className="rightSide">
        <Link to="/"> Home </Link>
        <Link to="/menu"> Menu </Link>
        <Link to="/about"> About </Link>
        <Link to="/contact"> Contact </Link>

        <Link to="/cart">
  <div className="cartIcon">
    <ShoppingCartIcon style={{ color: "orange", fontSize: "28px" }} />
    <span className="cartCount">{cart.length}</span>
  </div>
</Link>


        <button onClick={toggleNavbar}>
          <ReorderIcon />
        </button>
      </div>
    </div>
  );
}

export default Navbar;
