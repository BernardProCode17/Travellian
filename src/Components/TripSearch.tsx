import {IoIosArrowRoundForward} from "react-icons/io";

const TripSearch = () => {

    return (
        <div>
            <form action="tripSearch">
                <div>
                    <label htmlFor="destination">Destination</label>
                    <input id="destination" type="text"/>
                </div>

                <div>
                    <label htmlFor="person">Person</label>
                    <input id="person" type="text"/>
                </div>

                <div>
                    <label htmlFor="checkIn">Check In</label>
                    <input id="CheckIn" type="text"/>
                </div>

                <div>
                    <label htmlFor="checkOut">Check Out</label>
                    <input id="checkOut" type="text"/>
                </div>

                <div>
                    <button>Book Now</button>
                    <span><IoIosArrowRoundForward/></span>
                </div>
            </form>
        </div>
    )
}
export default TripSearch;