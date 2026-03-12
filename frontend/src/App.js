import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Cities from "./Cities";
import CityPage from "./CityPage";
import Header from "./Header";

function App() {
    return (
        <Router>
            <Header />

            <Routes>
                <Route path="/" element={<Cities />} />
                <Route path="/city/:id" element={<CityPage />} />
            </Routes>
        </Router>
    );
}

export default App;