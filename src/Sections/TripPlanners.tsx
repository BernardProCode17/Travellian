import TripplannerCard from "../Components/TripPlannerCard.tsx";
import {TripObject} from "../Misc/ImageArray.ts";

const TripPlanners = () => {

    return (
        <section>

            <div>
                <h2>Trip Planners</h2>
                <span></span>
                <p>20 years from now you will be more disappointed by the things that you didn’t do. Stop regretting and
                    start travelling, start throwing off the bowlines.</p>

                {/*button decorations*/}
                <div>
                    <span></span>
                    <button>View all trip plans</button>
                    <span></span>
                </div>
            </div>

            <div>
                <TripplannerCard TripCardInfo={TripObject}/>
            </div>

        </section>
    )
}

export default TripPlanners