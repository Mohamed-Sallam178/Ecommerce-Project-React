
import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Slider from "./Components/Slider";
import ProductsList from "./Components/ProductsList";
import About from "./Components/About";
import ProductDetails from "./Components/ProductDetails";
import CategoryList from "./Components/CategoryList";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Slider />
              <ProductsList />
            </>
          }
        />
        <Route path="about" element={<About />} />
        <Route path="category-list" element={<CategoryList />} />
        <Route path="/products/:productId" element={<ProductDetails/>}></Route>
        <Route path="/products/:catLi" element={<CategoryList/>}></Route>
      </Routes>
    </div>
  );
}

export default App;
