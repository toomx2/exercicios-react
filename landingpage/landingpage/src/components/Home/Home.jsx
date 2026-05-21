import Header from "../Header/Header";
import { FaArrowUp } from "react-icons/fa";

const Home = () => {
    return (
        <div className="hero-container">
            <Header />

            <div className="hero-content">
                <h1>A frontend developer <br /> that creates free <br /> quality content</h1>

                <p>Combining the logical precision of software development 
                    <br />with a strategic and analytical mindset, I transform clean 
                    <br />lines of code into immersive, optimized, and high-performance interfaces.
                </p>

                <button>
                    Explore Page{" "}
                    <FaArrowUp
                        style={{
                            transform: "rotate(40deg)",
                        }} 
                    />
                </button>
            </div>
        </div>
    );
};

export default Home;
