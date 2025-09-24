import React, { useState } from "react";
import MenuItem from "../components/MenuItem";
import { MenuList } from "../helpers/MenuList"; // Tera existing MenuList
import "../styles/Menu.css";

function Menu({ cart, setCart }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  const addToCart = (item) => setCart([...cart, item]);

  const filteredMenu = MenuList.filter((menuItem) =>
    menuItem.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedMenu = [...filteredMenu].sort((a, b) => {
    if (sortOrder === "lowToHigh") return a.price - b.price;
    if (sortOrder === "highToLow") return b.price - a.price;
    return 0;
  });

  return (
    <div className="menu">
      <h1 className="menuTitle">Our Menu</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search for pizza..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="menuSearch"
      />

      {/* Sorting */}
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="menuSort"
      >
        <option value="">Sort by Price</option>
        <option value="lowToHigh">Low to High</option>
        <option value="highToLow">High to Low</option>
      </select>

      <div className="menuList">
        {sortedMenu.map((menuItem, key) => (
          <MenuItem
            key={key}
            image={menuItem.image}
            name={menuItem.name}
            price={menuItem.price}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  );
}

export default Menu;
