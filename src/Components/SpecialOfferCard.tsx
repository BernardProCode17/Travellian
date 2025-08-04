import star from '../assets/Images/star.svg'

type CardInfoType = {
    imgScr: string;
    location: string;
    description: string;
    price: number;
}

const SpecialOfferCard = ({CardInfo}: CardInfoType) => {

    const cardObject: unknown[] = Object.values(CardInfo);
    console.log(cardObject);
    return (

        cardObject.map((card, index) => (
                <div key={index}>
                    <img src={card.imgScr} alt={card.location} width='320px'/>
                    {Array.from({length: 5}).map((_, idx) => (
                        <img src={star} alt="star" width="20px" key={idx}/>
                    ))}
                    <h3>{card.location}</h3>
                    <p>{card.description}</p>
                    <p>{card.price}</p>
                    <button>Details</button>
                </div>
            )
        ))
}

export default SpecialOfferCard