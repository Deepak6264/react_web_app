import "./App.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import { useState } from "react";
import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

function App() {
  const [cart, setCart] = useState([]); // Cart state

  return (
    <div className="App">
      <Router>
        {/* Pass cart to Navbar */}
        <Navbar cart={cart} />
        
        <Switch>
          <Route path="/" exact component={Home} />
          
          {/* Pass cart and setCart to Menu */}
          <Route
            path="/menu"
            exact
            render={(props) => <Menu {...props} cart={cart} setCart={setCart} />}
          />
          
          <Route path="/about" exact component={About} />
          <Route path="/contact" exact component={Contact} />
          <Route
  path="/cart"
  exact
  render={(props) => <Cart {...props} cart={cart} setCart={setCart} />}
/>

        </Switch>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
