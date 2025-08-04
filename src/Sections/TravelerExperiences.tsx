import TravelersCardToggle from "../Components/TravelersCardToggle.tsx";
import{Testimonials} from "../Misc/ImageArray.ts";

const TravelerExperiences = () => {

    return (
        <section>

            <div>
                <h2>Traveler's Experiences</h2>
                <span></span>
                <p>Here some awesome feedback from our travelers</p>
            </div>

            <div>
                <TravelersCardToggle CardList={Testimonials}/>
            </div>
        </section>
    )
}
export default TravelerExperiences;