import logo from '../assets/travellian_logo.svg';
import backgroundImage from '../assets/Hero Section.png'
import MobileMenu from "../Components/mobileMenu.tsx";
import TripSearch from "../Components/TripSearch.tsx";

const Home = () => {

    return (
        <section>
            
            {/*Background Image*/}
            <div>
                <img src={backgroundImage} alt="photo of a village with buildings" width='320px'/>
            </div>
            {/*Logo and Mobile menu*/}
            <div>
                <img src={logo} alt="travellian_logo"/>
                {/*Mobile menu icon*/}

                <nav>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">Explore</a></li>
                        <li><a href="/travel">Travel</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/pricing">Pricing</a></li>
                    </ul>
                </nav>

                    <div className="">
                        <a href="/login" className="btn">Login</a>
                        <a href="/signup" className="btn">Sign Up</a>
                    </div>

                <MobileMenu/>
            </div>

            {/*Home text*/}
            <div>
                <h1>Start Your Unforgettable Journey with us.</h1>
                <p>The best travel for your journey begins now</p>
            </div>

            <div>
            {/*Trip Search*/}
                <TripSearch/>
            </div>
        </section>
    )
}

export default Home