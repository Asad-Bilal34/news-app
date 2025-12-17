import React, { Component  } from 'react'
import {  Link } from "react-router-dom";
// import About from './About';
export default class NavBar extends Component {
  constructor(props){
    super(props);
    this.state = {isOpen:false}
  }
  toggleMenu = () =>{
    this.setState({isOpen: !this.state.isOpen});
  };
  closeManue = () =>{
    this.setState({ isOpen: false });
  }
  render() {
    return (
        
      <nav className="navbar navbar-expand-lg  navbar-dark bg-dark">
        <div className="container-fluid  ">
          <Link className="navbar-brand text-white " to="/about">
            Asad-Bilal
          </Link>
          <button
            className="navbar-toggler text-white"
            type="button"
            onClick={this.toggleMenu}
          >
            <span className="navbar-toggler-icon text-white"></span>
          </button>
          <div className={`collapse navbar-collapse ${this.state.isOpen ? "show" : ""}`}>
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link className="nav-link text-white" aria-current="page" to="/news" onClick={this.closeMenu}>
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white " to="/about" onClick={this.closeMenu}>
                  About
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white " to="/news" onClick={this.closeMenu}>
                  News
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white " to="/business" onClick={this.closeMenu}>
                  Business
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white " to="/entertainment" onClick={this.closeMenu}>
                  Entertainment
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white " to="/general" onClick={this.closeMenu}>
                  General
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white " to="/health" onClick={this.closeMenu}>
                  Health
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white " to="/science" onClick={this.closeMenu}>
                  Science
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white " to="/sports" onClick={this.closeMenu}>
                  Sports
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white " to="/technology" onClick={this.closeMenu}>
                  Technology
                </Link>
              </li>
            </ul>
            
          </div>
        </div>
      </nav>
      
    );
    
  }
}


