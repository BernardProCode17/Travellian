import React, { useState, useEffect } from "react";
import star from "../assets/Images/star.svg";

type CardType = {
    imgScr: string;
    location: string;
    description: string;
    price: number;
};

type Props = {
    CardList: Record<string, CardType>;
};

const CardToggle: React.FC<Props> = ({ CardList }) => {
    const cardArray = Object.values(CardList);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const cardsToShow = windowWidth <= 1152 ? 1 : Math.min(3, cardArray.length);
    const startIndex = currentIndex;
    const endIndex = startIndex + cardsToShow;
    const visibleCards = cardArray.slice(startIndex, endIndex);

    const canGoPrev = currentIndex > 0;
    const canGoNext = endIndex < cardArray.length;

    return (
        <div>
            {visibleCards.map((card, idx) => (
                <div key={startIndex + idx}>
                    <img src={card.imgScr} alt={card.location} width="320px" />
                    {Array.from({length: 5}).map((_, idx) => (
                        <img src={star} alt="star" width="20px" key={idx}/>
                    ))}
                    <h3>{card.location}</h3>
                    <p>{card.description}</p>
                    <p>&#8364;{card.price}</p>
                    <button>Details</button>
                </div>
            ))}
            <button disabled={!canGoPrev} onClick={() => setCurrentIndex(currentIndex - 1)}>
                &lt;
            </button>
            <button disabled={!canGoNext} onClick={() => setCurrentIndex(currentIndex + 1)}>
                &gt;
            </button>
        </div>
    );
};

export default CardToggle;