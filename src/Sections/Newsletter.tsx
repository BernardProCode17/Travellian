const Newsletter = () => {

    return (
        <section>
            <h2>Our Newsletter</h2>

            <form>
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" required />

                <button type="submit">Subscribe</button>
            </form>
        </section>
    )
}

export default Newsletter;