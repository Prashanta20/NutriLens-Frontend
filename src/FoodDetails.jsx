import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function FoodDetails() {
    const location = useLocation();
    const navigate = useNavigate();
    const { image, result } = location.state || {};

    // Gracefully handle invalid result
    if (!result) {
        return (
            <div style={{ textAlign: "center", marginTop: "50px" }}>
                <h1>Error</h1>
                <p>No food information available. Please go back and try again.</p>
                <button onClick={() => navigate("/")}>Back to Home</button>
            </div>
        );
    }

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h1>Food Details</h1>

            {/* Display the image */}
            {image && (
                <img
                    src={image}
                    alt="Analyzed Food"
                    style={{ width: "300px", marginBottom: "20px", border: "2px solid black" }}
                />
            )}

            {/* Display the food name */}
            <h2 style={{ fontSize: "24px", margin: "20px 0" }}>{result.name}</h2>

            {/* Display food details */}
            <div style={{ textAlign: "left", display: "inline-block" }}>
                <p><strong>Calories:</strong> {result.calories}</p>
                <p><strong>Protein:</strong> {result.protein}</p>
                <p><strong>Carbohydrates:</strong> {result.carbs}</p>
                <p><strong>Fat:</strong> {result.fat}</p>
                <p><strong>Vitamins:</strong> {result.vitamins && result.vitamins.join(", ")}</p>
            </div>

            {/* Back button */}
            <div style={{ marginTop: "40px" }}>
                <button onClick={() => navigate("/")} style={{ padding: "10px 24px", fontSize: "16px" }}>
                    Back to Home
                </button>
            </div>
        </div>
    );
}

export default FoodDetails;
