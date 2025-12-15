
import './App.css';
import React from "react";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Home from './component/Home';
import About from './About';
import Section from './component/Section';
import Navbar from './component/Navbar';



function App() {
  return (
    <div className="App">
      <Router>
         <Navbar/>
        <Switch>
          <Route exact path="/">
           <Home/>
          </Route>

          <Route path="/about">
            <About/>
          </Route>

          <Route path="/services">
            <Section/>
          </Route>
        </Switch>
      </Router>
    </div>
  );
}

export default App;
