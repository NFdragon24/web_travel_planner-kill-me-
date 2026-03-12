import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Cities() {
    const [cities, setCities] = useState([]);

    const cityImages = {
        Paris: "/images/paris.jpg",
        Tokyo: "/images/tokyo.jpg",
        Rome: "/images/rome.jpg"
    };

    useEffect(() => {
        fetch("http://localhost:5000/api/cities")
            .then(res => res.json())
            .then(data => setCities(data));
    }, []);

    return (
        <div style={{ fontFamily: "Arial, sans-serif" }}>

            {/* HERO SECTION */}
            <div
                style={{
                    padding: "70px",
                    textAlign: "center",
                    background: "linear-gradient(135deg,#60a5fa,#2563eb)",
                    color: "white"
                }}
            >
                <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>
                    Plan your next adventure
                </h1>

                <p style={{ fontSize: "18px", opacity: 0.9 }}>
                    Explore cities and discover the best places to visit
                </p>
            </div>

            {/* CITIES */}
            <div style={{ padding: "40px" }}>

                <h2 style={{ marginBottom: "30px" }}>Popular Cities</h2>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill,260px)",
                        gap: "25px"
                    }}
                >
                    {cities.map(city => (
                        <Link
                            key={city.id}
                            to={`/city/${city.id}`}
                            style={{
                                textDecoration: "none",
                                color: "black"
                            }}
                        >
                            <div
                                style={{
                                    borderRadius: "12px",
                                    overflow: "hidden",
                                    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                                    background: "white",
                                    transition: "transform 0.2s"
                                }}
                            >
                                <img
                                    src={cityImages[city.name]}
                                    alt={city.name}
                                    style={{
                                        width: "100%",
                                        height: "160px",
                                        objectFit: "cover"
                                    }}
                                />

                                <div style={{ padding: "18px" }}>
                                    <h3 style={{ margin: "0 0 6px 0" }}>{city.name}</h3>

                                    <p style={{ margin: 0, color: "gray" }}>
                                        {city.country}
                                    </p>
                                </div>

                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </div>
    );
}

export default Cities;