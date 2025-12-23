import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Contact from './pages/Contact';

function App() {
  const [view, setView] = useState('home');

  return (
    <div className="App">
      <Navbar setView={setView} />
      <main>
        {view === 'home' && <Home />}
        {view === 'shop' && <Shop />}
        {view === 'contact' && <Contact />}
      </main>
      <footer>
        <p>&copy; 2024 Stitch & Style Clothiers. Professional Family Business.</p>
      </footer>
    </div>
  );
}

export default App;