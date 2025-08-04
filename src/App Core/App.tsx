import Home from "../Sections/Home.tsx";
import PopularDestinations from "../Sections/PopularDestinations.tsx";
import SpecialOffer from "../Sections/SpecialOffer.tsx";
import OurBlog from "../Sections/OurBlog.tsx";
import TripPlanners from "../Sections/TripPlanners.tsx";
import DestinationGallery from "../Sections/DestinationGallery.tsx";
import TravelerExperiences from "../Sections/TravelerExperiences.tsx";
import Footer from "../Sections/Footer.tsx";
import Newsletter from "../Sections/Newsletter.tsx";

const App = () => {

    return(
        <main>
            <Home/>
            <PopularDestinations/>
            <SpecialOffer/>
            <OurBlog/>
            <TripPlanners/>
            <DestinationGallery/>
            <TravelerExperiences/>
            <Newsletter/>
            <Footer/>
        </main>
    )
}

export default App