import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem } from './store/CartSlice';

const plantsData = [
  {
    category: 'Air Purifying Plants',
    plants: [
      { id: 1,  name: 'Aloe Vera',      price: 15, image: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&auto=format&fit=crop' },
      { id: 2,  name: 'Snake Plant',    price: 20, image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&auto=format&fit=crop' },
      { id: 3,  name: 'Peace Lily',     price: 18, image: 'https://images.unsplash.com/photo-1616694614915-cbde9ef06af4?w=400&auto=format&fit=crop' },
      { id: 4,  name: 'Boston Fern',    price: 22, image: 'https://images.unsplash.com/photo-1597305877032-0668b3c6413a?w=400&auto=format&fit=crop' },
      { id: 5,  name: 'Rubber Plant',   price: 25, image: 'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=400&auto=format&fit=crop' },
      { id: 6,  name: 'Spider Plant',   price: 12, image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&auto=format&fit=crop' },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      { id: 7,  name: 'Lavender',       price: 20, image: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&auto=format&fit=crop' },
      { id: 8,  name: 'Jasmine',        price: 18, image: 'https://images.unsplash.com/photo-1587334207407-7c0eadc24d97?w=400&auto=format&fit=crop' },
      { id: 9,  name: 'Rosemary',       price: 15, image: 'https://images.unsplash.com/photo-1515586838455-8b2b4b0eb6d4?w=400&auto=format&fit=crop' },
      { id: 10, name: 'Mint',           price: 12, image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&auto=format&fit=crop' },
      { id: 11, name: 'Lemon Balm',     price: 14, image: 'https://images.unsplash.com/photo-1601733506591-93916e7c8f69?w=400&auto=format&fit=crop' },
      { id: 12, name: 'Hyacinth',       price: 16, image: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?w=400&auto=format&fit=crop' },
    ],
  },
  {
    category: 'Insect Repellent Plants',
    plants: [
      { id: 13, name: 'Oregano',        price: 10, image: 'https://images.unsplash.com/photo-1564590233946-1b7de353e92b?w=400&auto=format&fit=crop' },
      { id: 14, name: 'Marigold',       price: 8,  image: 'https://images.unsplash.com/photo-1474557157379-8aa74a6ef541?w=400&auto=format&fit=crop' },
      { id: 15, name: 'Geranium',       price: 20, image: 'https://images.unsplash.com/photo-1589974733002-5ceacaf78a53?w=400&auto=format&fit=crop' },
      { id: 16, name: 'Basil',          price: 9,  image: 'https://images.unsplash.com/photo-1618375531912-867984bdfd87?w=400&auto=format&fit=crop' },
      { id: 17, name: 'Catnip',         price: 13, image: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=400&auto=format&fit=crop' },
      { id: 18, name: 'Pitcher Plant',  price: 30, image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&auto=format&fit=crop' },
    ],
  },
];

function Navbar() {
  const cartItems = useSelector(state => state.cart.items);
  const totalQty = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🌿 Paradise Nursery</Link>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Plants</Link></li>
        <li>
          <Link to="/cart" className="cart-icon-wrapper">
            🛒
            <span className="cart-badge">{totalQty}</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const [added, setAdded] = useState({});

  const isAdded = (id) => added[id] || cartItems.some(i => i.id === id);

  const handleAdd = (plant) => {
    dispatch(addItem(plant));
    setAdded(prev => ({ ...prev, [plant.id]: true }));
  };

  return (
    <div className="product-page">
      <Navbar />
      {plantsData.map(cat => (
        <div key={cat.category} className="category-section">
          <h2 className="category-title">{cat.category}</h2>
          <div className="plants-grid">
            {cat.plants.map(plant => (
              <div key={plant.id} className="plant-card">
                <img src={plant.image} alt={plant.name} className="plant-img" />
                <div className="plant-info">
                  <div className="plant-name">{plant.name}</div>
                  <div className="plant-price">${plant.price}</div>
                  <button
                    className="add-to-cart-btn"
                    onClick={() => handleAdd(plant)}
                    disabled={isAdded(plant.id)}
                  >
                    {isAdded(plant.id) ? '✔ Added' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
