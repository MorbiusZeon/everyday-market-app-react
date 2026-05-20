import MarketImage from "../../assets/EverydayMarket.jpg";

function Header() {
  return (
    <header className="header">
      <img
        src={MarketImage}
        alt="Market"
        className="header-image"
      />

      <h1>Everyday Market - Liboire</h1>
    </header>
  );
}

export default Header;