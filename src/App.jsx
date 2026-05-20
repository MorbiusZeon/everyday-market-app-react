// Author: Liboire

import Header from "./components/common/Header";
import ProductsPage from "./components/market/ProductsPage";
import "./App.css";


// Main application component divide in two main sections: the header and the products page.
function App() {
  return (
    <div className="container">
      <Header />
      <ProductsPage />
    </div>
  );
}

export default App;