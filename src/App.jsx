import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./Components/Home";
import Pets from "./Components/Pets";
import Contact from "./Components/Contact";
import Products from "./Components/Products";
import Dogs from "./Components/Dogs";
import Cats from "./Components/Cats";
import Birds from "./Components/Birds";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
    <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top">
  <div className="container">

    <Link className="navbar-brand" to="/">
      PetShop
    </Link>

    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarNav"
    >
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">

      <ul className="navbar-nav ms-auto">

        <li className="nav-item">
          <Link className="nav-link" to="/">Home</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/pets">Pets</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/products">Products</Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link" to="/contact">Contact</Link>
        </li>

      </ul>

    </div>

  </div>
</nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pets" element={<Pets />} />
        <Route path="/products" element={<Products />} />
        <Route path="/dogs" element={<Dogs />} />
        <Route path="/cats" element={<Cats />} />
        <Route path="/birds" element={<Birds />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;