// // import Categories from "./categories";


import { useState } from "react";

function About() {
    const [showMore, setShowMore] = useState(false);

    return (
        <div className="about">
            <h1>Learn More about our online store</h1>

            {!showMore ? (
                <button
                    className="learn-btn"
                    onClick={() => setShowMore(true)}
                >
                    Learn More

                </button>
            ) : (
                <>
                    <p>
                        Welcome to our online store! We offer a wide range of products,
                        including electronics, fashion, home & kitchen, furniture,
                        sports, books, toys, and beauty products. Our mission is to
                        provide high-quality products and an enjoyable shopping
                        experience for every customer.
                    </p>

                    <button
                        className="learn-btn"
                        onClick={() => setShowMore(false)}
                    >
                        Back
                    </button>

                    <p>

                    </p>
                </>
            )}
        </div>
    );
}

export default About;