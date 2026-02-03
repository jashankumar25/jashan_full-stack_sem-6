import { Link } from "react-router-dom";

function Home() {
    return (
        <div>
            <h1>Home Page</h1>

            <Link to="/about">Go to About</Link>
            <br />
            <Link to="/product/101">Go to Product 101</Link>
            <br />
            <Link to="/product/shoes">Go to Product Shoes</Link>
        </div>
    );
}

export default Home;
