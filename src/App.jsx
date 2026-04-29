import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Cantact from './pages/Cantact'; // Kontakt sahifasi
import Lugat from './pages/Lugat';   // Yangi Lug'at sahifasi

function App() {
  return (
    <>
      <nav style={styles.navbar}>
        <NavLink to="/" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}>
          Home
        </NavLink>
        {" | "}
        <NavLink to="/lugat" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}>
          Lug'at Yodlash 📚
        </NavLink>
        {" | "}
        <NavLink to="/about" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}>
          About
        </NavLink>
        {" | "}
        <NavLink to="/cantact" style={({ isActive }) => ({ color: isActive ? 'red' : 'blue', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}>
          Cantact
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lugat" element={<Lugat />} /> {/* Lug'at yo'li qo'shildi */}
        <Route path="/about" element={<About />} />
        <Route path="/cantact" element={<Cantact />} />
      </Routes>
    </>
  );
}

// Navigatsiya paneli ko'rinmas bo'lib qolmasligi uchun biroz uslub beramiz
const styles = {
  navbar: {
    padding: "20px",
    background: "#141b2d",
    marginBottom: "20px",
    borderRadius: "8px",
    fontFamily: "sans-serif"
  }
};

export default App;