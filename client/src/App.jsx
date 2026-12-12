import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Header from './components/Header/Header';
import CategoryMenu from './components/Header/CategoryMenu';
import LoginDialog from './components/Auth/LoginDialog';
import Footer from './components/Common/Footer';
import HomePage from './pages/Home/HomePage';
import ProductListPage from './pages/Products/ProductListPage';
import ProductDetailPage from './pages/ProductDetail/ProductDetailPage';
import CartPage from './pages/Cart/CartPage';
import CheckoutPage from './pages/Checkout/CheckoutPage';
import OrdersPage from './pages/Orders/OrdersPage';
import OrderDetailPage from './pages/Orders/OrderDetailPage';
import WishlistPage from './pages/Wishlist/WishlistPage';
import AdminPage from './pages/Admin/AdminPage';
import { fetchCategories } from './redux/actions/productActions';
import { restoreSession } from './redux/actions/authActions';
import { loadCart } from './redux/actions/cartActions';

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(restoreSession());
    dispatch(loadCart());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Header />
      <CategoryMenu />
      <LoginDialog />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/order/:orderId" element={<OrderDetailPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
