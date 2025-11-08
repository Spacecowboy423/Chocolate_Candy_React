/** @format */
import CandyCard from "./CandyCard.js";
import candies from "./CandyData.js";

const CandyContainer = () => {
    return (
        <div className="candies_container">
            {candies.map((candy, index) => (
                <CandyCard key={index} candy={candy} />
                )
            )}
        </div>
    );
};

export default CandyContainer;