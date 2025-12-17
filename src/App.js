import "./App.css";
import React, { Component } from "react";
import NavBar from "./component/NavBar";
import News from "./News";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./component/About";
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {

  state = {
    progress:0
  }

  setProgress = (progress)=>{
    this.setState({progress:progress})
  }

  render() {
    return (
      <>
        
        <BrowserRouter>
        <NavBar  />
        <LoadingBar
        color="#f11946"
        progress={this.state.progress}
        height={3}
        
      />
          <Routes>
            <Route path="/about" element={<About setProgress={this.setProgress} />} />
            
            <Route exact path="/news" element={<News setProgress={this.setProgress} key="general" pageSize={4} country="US" category="general" />} />
            <Route exact path="/business" element={<News setProgress={this.setProgress} key="business" pageSize={4} country="US" category="business" />} />
            <Route exact path="/entertainment" element={<News setProgress={this.setProgress} key="entertainment" pageSize={4} country="US" category="entertainment" />} />
            <Route exact path="/health" element={<News setProgress={this.setProgress} key="health" pageSize={4} country="US" category="health" />} />
            <Route exact path="/science" element={<News setProgress={this.setProgress} key="science" pageSize={4} country="US" category="science" />} />
            <Route exact path="/general" element={<News setProgress={this.setProgress} key="general" pageSize={4} country="US" category="general" />} />
            <Route exact path="/technology" element={<News setProgress={this.setProgress} key="technology" pageSize={4} country="US" category="technology" />} />
            <Route exact path="/sports" element={<News setProgress={this.setProgress} key="sports" pageSize={4} country="US" category="sports" />} />
            
          </Routes>
          
        </BrowserRouter>
      </>
    );
  }
}
