import React from "react";
import { Link } from "react-router-dom";

function Header() {
    return (
        <div
            style={{
                background: "#1e293b",
                color: "white",
                padding: "20px 40px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
            }}
        >
            <Link
                to="/"
                style={{
                    textDecoration: "none",
                    color: "white",
                    fontSize: "24px",
                    fontWeight: "bold"
                }}
            >
                🌍 Travel Planner
            </Link>

            
        </div>
    );
}

export default Header;