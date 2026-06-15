import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { removeItem, updateQuantity } from "./store/CartSlice";

function CartItem() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cart = useSelector((state) => state.cart.items);

  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const calculateTotalCost = (item) => {
    return (item.price * item.quantity).toFixed(2);
  };

  const handleContinueShopping = () => {
    navigate("/products");
  };

  const handleCheckout = () => {
    alert("Coming Soon! Thank you for shopping at Paradise Nursery 🌿");
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.id));
    }
  };

  const handleRemove = (itemId) => {
    dispatch(removeItem(itemId));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = calculateTotalAmount();

  return (
    <div className="cart-container">
      <Navbar />
      <div className="cart-page">
        <div className="cart-header-row">
          <h1 className="cart-title">Shopping Cart 🛒</h1>
          <div className="cart-summary">
            <span className="total-items">Total Plants: {totalItems}</span>
            <span className="cart-total-price">
              Total Amount: ${totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="cart-actions">
          <button className="continue-btn" onClick={handleContinueShopping}>
            ← Continue Shopping
          </button>
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty 🌱</h2>
            <button className="get-started-button" onClick={handleContinueShopping}>
              Browse Plants
            </button>
          </div>
        ) : (
          <div className="cart-items-list">
            {cart.map((item) => (
              <div key={item.id} className="cart-item-card">
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-item-img"
                />
                <div className="cart-item-info">
                  <h4 className="cart-item-name">{item.name}</h4>
                  <p className="cart-item-unit-price">
                    Unit Price: ${item.price}
                  </p>
                  <p className="cart-item-subtotal">
                    Total: ${calculateTotalCost(item)}
                  </p>
                </div>
                <div className="cart-item-controls">
                  <button
                    className="qty-btn"
                    onClick={() => handleDecrement(item)}
                  >
                    -
                  </button>
                  <span className="qty-num">{item.quantity}</span>
                  <button
                    className="qty-btn"
                    onClick={() => handleIncrement(item)}
                  >
                    +
                  </button>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleRemove(item.id)}
                >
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

function Navbar() {
  const cart = useSelector((state) => state.cart.items);
  const totalQty = cart.reduce((sum, i) => sum + i.quantity, 0);
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🌿 Paradise Nursery</Link>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Plants</Link></li>
        <li>
          <Link to="/cart" className="cart-icon-wrapper">
            🛒 <span className="cart-badge">{totalQty}</span>
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default CartItem;
