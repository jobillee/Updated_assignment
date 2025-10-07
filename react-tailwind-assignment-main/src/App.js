import logo from './logo.svg';
import './App.css';
import Header from "./Header";
import ProfileContent from "./ProfileContent";
import SideBar from "./SideBar";
import Footer from "./Footer";
import ProductCard from "./ProductCard";
import './ProductCard.css';


function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex flex-1">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
      <Footer />
    </div>
  );
}

export default App;
