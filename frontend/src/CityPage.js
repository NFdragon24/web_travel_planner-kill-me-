import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function CityPage() {
    const { id } = useParams();

    const [places, setPlaces] = useState([]);
    const [events, setEvents] = useState([]);

    useEffect(() => {

        fetch(`http://localhost:5000/api/places/${id}`)
            .then(res => res.json())
            .then(data => setPlaces(data));

        fetch(`http://localhost:5000/api/events/${id}`)
            .then(res => res.json())
            .then(data => setEvents(data));

    }, [id]);

    return (
        <div style={{ padding: "40px", fontFamily: "Arial" }}>

            <h1>City Travel Guide</h1>

            {/* PLACES */}

            <h2 style={{ marginTop: "30px" }}>Places to Visit</h2>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill,250px)",
                    gap: "20px",
                    marginTop: "20px"
                }}
            >
                {places.map(place => (
                    <div
                        key={place.id}
                        style={{
                            borderRadius: "10px",
                            padding: "20px",
                            background: "white",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                        }}
                    >
                        <h3>{place.name}</h3>
                        <p>{place.description}</p>
                    </div>
                ))}
            </div>


            {/* EVENTS */}

            <h2 style={{ marginTop: "50px" }}>Worthwhile Experiences</h2>

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill,250px)",
                    gap: "20px",
                    marginTop: "20px"
                }}
            >
                {events.map(event => (
                    <div
                        key={event.id}
                        style={{
                            borderRadius: "10px",
                            padding: "20px",
                            background: "#fff7ed",
                            boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
                        }}
                    >
                        <h3>{event.title}</h3>
                        <p>{event.description}</p>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default CityPage;