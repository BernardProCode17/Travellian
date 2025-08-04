import {DestinationObject} from '../Misc/ImageArray.ts'
import ImageToggle from "../Components/ImageToggle.tsx";

const DestinationGallery = () => {
    return (
        <section>

            <div>
                <h2>Destination Gallery</h2>
                <span></span>
                <p>Our photo gallery on trip</p>
            </div>
            <div>
                <ImageToggle ImageList={DestinationObject}/>
            </div>
        </section>
    )
}

export default DestinationGallery