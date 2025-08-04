import colBlock_1 from '../assets/Images/Col-block.jpg';
import colBlock_2 from '../assets/Images/Col-block (1).jpg';
import Paris from '../assets/Images/Col-block (5).jpg';
import colBlock_3 from '../assets/Images/Col-block (2).jpg';
import lisbon from '../assets/Images/Image Container (7).jpg';
import Athens from '../assets/Images/Image Container (8).jpg';
import Rome from '../assets/Images/Image Container (9).jpg';
import Coliseum from '../assets/Images/Image Container (3).jpg';
import Barcelona from '../assets/Images/Image Container (4).jpg';
import Budapest from '../assets/Images/Col-block (3).jpg';
import people_1 from '../assets/Images/Col-block (4).jpg'
import people_2 from '../assets/Images/Image Container (2).jpg'
import people_3 from '../assets/Images/Image Container (1).jpg'
import people_4 from '../assets/Images/Image Container.jpg'
import avatar_1 from '../assets/Images/Avatar.png'
import avatar_2 from '../assets/Images/Avatar (1).png'
import avatar_3 from '../assets/Images/Avatar (2).png'

export const imageObject_1 = {
    img_1: {
        image: colBlock_1,
        name: 'Monument Of Berlin',
        location: 'Berlin, Germany',
    },
    img_2: {
        image: colBlock_2,
        name: 'Millennium Bridge',
        location: 'London, United Kingdom ',
    },
    img_3: {
        image: colBlock_3,
        name: 'Rialto Bridge',
        location: 'Venice, Italy',
    }
}

export const CardObject = {
    img_1: {
        image: lisbon,
        location: ' Lisbon, Portugal',
        description: '5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.',
        price: 500
    }, img_2: {
        image: Athens,
        location: ' Lisbon, Portugal',
        description: '5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.',
        price: 800
    }, img_3: {
        image: Rome,
        location: ' Lisbon, Portugal',
        description: '5 nights and 4 days in 5 star hotel, breakfast and lunch included. Very popular during the renaissance. Passage and going through the cites of the world in classical literature.',
        price: 750
    }
}


export const TripObject = {
    trip_1: {
        image: Coliseum,
        type: 'Guided Tour',
        name: 'Rome City Tour',
        price: 99,
        length: 7,
        rating: 4

    }, trip_2: {
        image: Paris,
        type: 'Guided Tour',
        name: 'Paris City Tour',
        price: 95,
        length: 7,
        rating: 3

    }, trip_3: {
        image: Barcelona,
        type: 'Guided Tour',
        name: 'Barcelona City Tour',
        price: 89,
        length: 7,
        rating: 4

    }, trip_4: {
        image: Budapest,
        type: 'Guided Tour',
        name: 'Budapest City Tour',
        price: 89,
        length: 7,
        rating: 5

    }
}

export const DestinationObject = {
    img_1: {
        image: people_1,
        alt: 'People 1',
    },
    img_2: {
        image: people_2,
        alt: 'People 2',
    },
    img_3: {
        image: people_3,
        alt: 'People 3',
    },
    img_4: {
        image: people_4,
        alt: 'People 4',
    }
};

export const Testimonials = {
    testimonial_1: {
        image: avatar_1,
        name: 'John Doe',
        title: 'Accountant',
        review: 'But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.',
        rating: 5,
    },
    testimonial_2: {
        image: avatar_2,
        name: 'John Smith',
        title: 'Journalist, HWO News',
        review: 'But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.',
        rating: 4.3,
    },
    testimonial_3: {
        image: avatar_3,
        name: 'Tamara Bellis',
        title: 'Managing Director, JTH',
        review: 'But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness.',
        rating: 3,
    }
}