import { Routes, Route } from 'react-router-dom';
import './App.css';
import LandingPage from './AboutUs';
import ProductList from './ProductList';
import CartItem from './CartItem';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/products" element={<ProductList />} />
      <Route path="/cart" element={<CartItem />} />
    </Routes>
  );
}

export default App;
