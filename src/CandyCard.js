/** @format */
import { useState } from "react";

const CandyCard = ({ candy }) => {
    const [showModal, setShowModal] = useState(false);

    const handleOpenModal = () => {
        setShowModal(true);
    };
    
    const handleCloseModal = () => {
        setShowModal(false);
    };

    return (
        <div className="candy-card">
            <img
                src={ `${candy.image}` }
                alt={ `${candy.candy}` }
                style={{
                    padding: "10px 20px",
                    textAlign: "center",
                    color: "goldenrod",
                    background: "#60dbeb",
                    height: "100px",
                    width: "120px",
                }}
            />
            {/* <h2>Meeting Information</h2> */}
            <h3>{candy.candy}</h3>
            <p>{candy.description}</p>
            <button className="btn-primary" onClick={handleOpenModal}>Show Candy Info</button>

            {showModal && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        <h4>Nutrition Information</h4>
                        <p>{candy.calories}</p>
                        <p>{candy.ingredients}</p>
                        <button className="btn-primary" onClick={handleCloseModal}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CandyCard;