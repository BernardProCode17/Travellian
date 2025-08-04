import ImageToggle from "../Components/ImageToggle.tsx";
import {imageObject_1} from "../Misc/ImageArray.ts";

const PopularDestinations = () => {

    return (
        <section>
            <div>

                <h2>Popular Destinations</h2>
                <span></span>
                <p>Most popular destinations around the world, from historical places to natural wonders.</p>
            </div>

            <div>
                <ImageToggle ImageList={Object.values(imageObject_1)} />
            </div>

        </section>
    )
}

export default PopularDestinations