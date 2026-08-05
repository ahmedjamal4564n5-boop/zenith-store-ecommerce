import { Route, Routes, useLocation } from "react-router";
import Home from "./page/Home/Home";
import ProductDatils from "./page/ProductDetails/ProductDatils";
import PageCart from "./page/cart/PageCart";
import { Toaster } from "react-hot-toast";
import PageHeart from "./page/Heart/PageHeart";
import SingeUp from "./page/LogeIN/SingeUp";
import Register from "./page/LogeIN/Register";
import Profile from "./page/Profile/Profile";
import CategoriePage from "./page/Home/categoriePage/CategoriePage";
import CheckOut from "./page/checkout/CheckOut";
import Contact from "./page/contact/Contact";
import SearchResult from "./page/search/SearchResult";
import Footer from "./componet/footer/Footer";
import Header from "./componet/header/Header";
import Shop from "./page/Shop";
import Category from "./page/Categorypage/Category/Category";
import TodaysDeals from "./page/TodaysDeals/TodaysDeals";

function App() {
  const location = useLocation();

  const hideHeaderRoutes = ["/register", "/login"];

  const shouldHideHeader = hideHeaderRoutes.includes(location.pathname);
  const isAuthPage = hideHeaderRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHideHeader && (
        <header>
          <Header />
        </header>
      )}

      <Toaster position="bottom-right" reverseOrder={false} />
<main className={isAuthPage ? "" : "pt-[148px]"}>        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/categories" element={<Category />} />
          <Route path="/today-deals" element={<TodaysDeals />} />

          <Route path="/search" element={<SearchResult />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/order" element={<CheckOut />} />
          <Route path="/category/:category" element={<CategoriePage />} />
          <Route path="/cart" element={<PageCart />} />
          <Route path="/login" element={<SingeUp />} />
          <Route path="/register" element={<Register />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/heart" element={<PageHeart />} />
          <Route path="/products/:id" element={<ProductDatils />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
