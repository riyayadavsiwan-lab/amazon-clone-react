function Header() {
  return (
    <header className="navbar">
      <div className="logo">amazon</div>

      <div className="search-box">
        <input type="text" placeholder="Search Amazon" />
        <button>🔍</button>
      </div>

      <div className="nav-links">
        <span>Account</span>
        <span>Orders</span>
        <span>Cart 🛒</span>
      </div>
    </header>
  );
}

export default Header;