import { Link } from 'react-router-dom';

function AboutUs() {
  return (
    <div className="landing">
      <div className="landing-content">
        <h1>🌿 Paradise Nursery</h1>
        <p>
          Welcome to Paradise Nursery — your one-stop destination for beautiful,
          hand-picked houseplants. We are passionate about bringing nature indoors
          and helping you create a greener, healthier living space. Whether you
          are a seasoned plant parent or just starting your green journey, we have
          the perfect plant for you. Our plants are carefully sourced, lovingly
          nurtured, and ready to brighten up your home.
        </p>
        <Link to="/products" className="get-started-btn">
          🛒 Get Started
        </Link>
      </div>
    </div>
  );
}

export default AboutUs;
