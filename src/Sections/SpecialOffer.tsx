import {CardObject} from "../Misc/ImageArray.ts";
import CardToggle from "../Components/CardToggle.tsx";

const SpecialOffer = () => {
    return (
        <section>

            <div>
                <h2>Special Offer</h2>
                <span></span>
                <p>Check out our special offer and discounts</p>
            </div>

            <div>
                {/*<SpecialOfferCard CardInfo={CardObject} />*/}
                <CardToggle CardList={CardObject}/>
            </div>
        </section>
    )
}

export default SpecialOffer