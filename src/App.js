
import "./App.css";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import {BrowserRouter as Router,Route,Routes } from "react-router-dom";

function App() {
  return (
    <div className="App">
      <Router>
      <Navbar />
      <Routes >
        <Route path="/" exact component={Home} />
        <Route path="/about" component={About} />
      </Routes >
      </Router>
    </div>
  );
}

export default App;
