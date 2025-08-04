import star from "../assets/Images/star.svg";

const TripplannerCard = ({TripCardInfo}) => {

    const TripCardObject = Object.values(TripCardInfo);

    return (
        <button>
            {TripCardObject.map((trip, index) => (
                <div className="trip-card" key={index}>
                    <img src={trip.image} alt={trip.name} width={320}/>
                    <p>{trip.type}</p>
                    <p>&#8364;{trip.price}/day</p>
                    <h3>{trip.name}</h3>
                    {Array.from({length: trip.rating}).map((_, idx) => (
                        <img src={star} alt="star" width="20px" key={idx}/>
                    ))}
                    <p>{trip.length} Days Tour</p>
                </div>
            ))}
        </button>
    )
}

export default TripplannerCard;