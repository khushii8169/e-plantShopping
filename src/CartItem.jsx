import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeItem, updateQuantity } from './store/CartSlice';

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

function CartItem() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalQty   = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const totalCost  = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const handleIncrease = (item) =>
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.id));
    }
  };

  const handleDelete  = (id) => dispatch(removeItem(id));

  const handleCheckout = () => alert('Coming Soon! 🚀 Thank you for shopping with Paradise Nursery!');

  return (
    <div>
      <Navbar />
      <div className="cart-page">
        <div className="cart-header-row">
          <h1 className="cart-title">🛒 Shopping Cart</h1>
          <div className="cart-summary">
            <span>🌿 Total Plants: {totalQty}</span>
            <span className="cart-total-price">💰 Total: ${totalCost.toFixed(2)}</span>
          </div>
        </div>

        <div className="cart-actions">
          <Link to="/products" className="continue-btn">← Continue Shopping</Link>
          <button className="checkout-btn" onClick={handleCheckout}>Checkout</button>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty 🌱</h2>
            <Link to="/products" className="get-started-btn" style={{ display: 'inline-block', marginTop: 16 }}>
              Browse Plants
            </Link>
          </div>
        ) : (
          <div className="cart-items-list">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item-card">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-unit-price">Unit price: ${item.price}</div>
                </div>
                <div className="cart-item-controls">
                  <button className="qty-btn" onClick={() => handleDecrease(item)}>−</button>
                  <span className="qty-num">{item.quantity}</span>
                  <button className="qty-btn" onClick={() => handleIncrease(item)}>+</button>
                </div>
                <div className="cart-item-subtotal">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
                <button className="delete-btn" onClick={() => handleDelete(item.id)}>
                  🗑 Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default CartItem;
