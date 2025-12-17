import React, { Component } from "react";
import {
  FaHome,
  FaUser,
  FaBriefcase,
  FaEnvelope,
  FaCommentDots,
  FaSun,
} from "react-icons/fa";

export default class About extends Component {
  render() {
    return (
      <div
        style={{
          backgroundColor: "#111",
          minHeight: "100vh",
          display: "flex",
          justifyContent: "flex-start", // ⬅️ push everything to left
          alignItems: "center",
          color: "#fff",
          fontFamily: "Arial, sans-serif",
          position: "relative",
          padding: "40px",
        }}
      >
        {/* Theme toggle (top-right) */}
        <div
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            backgroundColor: "#333",
            borderRadius: "50%",
            padding: "10px",
            cursor: "pointer",
            width: "50px", 
            height: "50px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <FaSun color="#fff" />
        </div>

        {/* Sidebar icons */}
        <div
          style={{
            position: "absolute",
            right: "20px",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            fontSize: "20px",
            
          }}
        >
          {[
            { icon: <FaHome />, label: "Home" },
            { icon: <FaUser />, label: "About" },
            { icon: <FaBriefcase />, label: "Portfolio" },
            { icon: <FaEnvelope />, label: "Contact" },
            { icon: <FaCommentDots />, label: "Chat" },
          ].map((item, i) => (
            <div
              key={i}
              style={{
                width: "50px", 
                height: "50px", 
                backgroundColor: "#333",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                transition: "all 0.3s ease",
                color: "#fff",
                fontSize: "20px",
                position: "relative",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f1c40f";
                e.currentTarget.style.color = "#111";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#333";
                e.currentTarget.style.color = "#fff";
              }}
            >
              {item.icon}
              {/* Tooltip text */}
              <span
                style={{
                  position: "absolute",
                  right: "60px",
                  background: "#333",
                  padding: "5px 10px",
                  borderRadius: "5px",
                  fontSize: "14px",
                  opacity: "0",
                  transition: "opacity 0.3s ease",
                  color: "#fff",
                  pointerEvents: "none",
                }}
                className="tooltip"
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Main section */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            maxWidth: "1200px",
            width: "100%",
            gap: "50px",
            marginLeft: "10px", 
          }}
        >
          
          <div style={{ flex: "1", display: "flex", justifyContent: "flex-start" }}>
            <img
              src="Asad.JPG" 
              alt="Asad Bilal"
              style={{
                width: "100%",
                maxWidth: "450px",
                borderRadius: "20px",
                objectFit: "cover",
                boxShadow: "0px 4px 25px rgba(0,0,0,0.6)",
              }}
            />
          </div>

          
          <div style={{ flex: "1" }}>
            <h2
              style={{
                fontSize: "50px",
                color: "#f1c40f",
                marginBottom: "10px",
                fontWeight: "bold",
              }}
            >
              — I'M ASAD BILAL.
            </h2>
            <h1
              style={{
                fontSize: "40px",
                fontWeight: "bold",
                marginBottom: "20px",
              }}
            >
              REACT DEVELOPER
            </h1>
            <p
              style={{
                marginBottom: "30px",
                lineHeight: "1.6",
                color: "#ccc",
                maxWidth: "500px",
              }}
            >
              I'm a Pakistan-based web developer focused on crafting clean & user-friendly
              experiences. I am passionate about building excellent software that improves
              the lives of those around me.
            </p>

            
            <button
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "12px 24px",
                fontSize: "16px",
                borderRadius: "30px",
                border: "2px solid #f1c40f",
                backgroundColor: "transparent",
                color: "#fff",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              MORE ABOUT ME
              <span
                style={{
                  backgroundColor: "#f1c40f",
                  color: "#111",
                  borderRadius: "50%",
                  padding: "8px 12px",
                  fontWeight: "bold",
                }}
              >
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
