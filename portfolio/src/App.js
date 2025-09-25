import logo from './logo.svg';
import React, { useState } from "react";
import './App.css';
import Header from './Component/Header';
// import About from './Component/About';




function App() {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <div className="App">
     <Header />
     {/* <About /> */}
 
    </div>
  );
}

export default App;
