# React Pizza Website

This project is a **React-based pizza ordering website**.  
It is originally based on [this repository](https://github.com/machadop1407/react-website-tutorial) by machadop1407, but I have made several enhancements and improvements.

## Features & Changes Made

1. **Search Functionality**  
   - Added a search bar on the Menu page to filter pizzas by name.

2. **Sorting Functionality**  
   - Added a dropdown to sort pizzas by price (Low to High / High to Low).

3. **Cart Interaction**  
   - Implemented "Add to Cart" button for each menu item.
   - Connected Navbar and Menu components through **props** to display cart count dynamically.
   - Added a dedicated **Cart page** to view all items added.

4. **Quantity Management**  
   - Added **+ / - buttons** in the Cart page to increase or decrease item quantity.
   - Total price updates automatically based on quantity.
   - Items are removed automatically when quantity becomes 0.

5. **Component Communication**  
   - Used **props** to pass `cart` and `setCart` between components instead of using a backend or Redux.

## Original Repository
- Source: [React Website Tutorial](https://github.com/machadop1407/react-website-tutorial)
- Note: All enhancements are implemented on top of this original project.
