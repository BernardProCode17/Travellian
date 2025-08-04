import logo from '../assets/travellian_logo.svg';
import facebook from '../assets/icons/facebook.svg';
import instagram from '../assets/icons/instagram.svg';
import twitter from '../assets/icons/twitter.svg';
import pinterest from '../assets/icons/pinterest.svg';

const Footer = () => {

    return (
        <footer>

            <div>
                <img src={logo} alt="Travellian logo"/>
                <p>Copyright © Travellian 2020 All rights reserved</p>
                <span>Attribution</span>
                <p>Designed by <a href='https://www.figma.com/@alrazisiam'>@alrazisiam</a></p>
                <p>Developed by <a href='https://www.bernardevelopages.com'>Bernard Clarke</a></p>
            </div>

            <div>
                <h3>Menu</h3>
                <nav>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">Explore</a></li>
                        <li><a href="/travel">Travel</a></li>
                        <li><a href="/blog">Blog</a></li>
                        <li><a href="/pricing">Pricing</a></li>
                    </ul>
                </nav>
            </div>

            <div>
                <h3>Information</h3>
                <nav>
                    <ul>
                        <li><a href="/destination">Destination</a></li>
                        <li><a href="/support">Support</a></li>
                        <li><a href="/tc">Terms & Conditions</a></li>
                        <li><a href="/privacy">Privacy</a></li>
                    </ul>
                </nav>
            </div>

            <div>
                <h3>Contact Info</h3>
                <a>+123 456 789</a>
                <a href="mailto:info@travellian.com">info@travellian.com</a>
                <address>1245, New York, USA</address>
            </div>

            <div>
                <h3>Follow Us</h3>
                <nav>
                    <ul>
                        <li><a href="https://www.facebook.com/travellian"><img src={facebook} alt={'facebook logo'}/> Facebook</a></li>
                        <li><a href="https://www.instagram.com/travellian"><img src={instagram} alt={'instagram logo'}/>Instagram</a></li>
                        <li><a href="https://www.twitter.com/travellian"><img src={twitter} alt={'twitter logo'}/>Twitter</a></li>
                        <li><a href="https://www.pinterest/travellian"><img src={pinterest} alt={'pinterest logo'}/>Pinterest</a></li>
                    </ul>
                </nav>
            </div>
        </footer>
    )
}

export default Footer;