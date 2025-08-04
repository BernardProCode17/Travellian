import italy from '../assets/Images/Image Container (6).jpg'
const OurBlog = () => {

    return (
        <section>

            <div>
                <h2>Our Blog</h2>
                <span></span>
                <p>An insight the incredible experience in the world</p>
            </div>

            <article>
                <img src={italy} alt="italy Blog Image" width={320}/>
                <h3>Beautiful Italy Let’s travel</h3>
                <p>But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was
                    born and I will give you a complete account of the system and expound the actual teachings of the
                    great explorer of the truth, the master- builder of human happiness. No one rejects, dislike, or
                    avoids plasure itself, because it is pleasure, but because those who do not know how to pursue
                    pleasure rationally encounter consequences that are extremly painful. Nor again is there anyone who
                    loves or pursues.</p>
                <button>Read More &rarr;</button>

            </article>
        </section>
    )
}

export default OurBlog