import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CategoryBar from '../../components/Home/CategoryBar';
import BannerCarousel from '../../components/Home/BannerCarousel';
import ProductRow from '../../components/Home/ProductRow';
import { PromoGrid, NewsletterBar } from '../../components/Home/PromoGrid';
import { fetchProducts } from '../../redux/actions/productActions';
import './HomePage.css';

const HomePage = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.catalog);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const topDeals = products.filter((p) => (p.discountPercent || 0) >= 40);
  const mobilesAndTech = products.filter(
    (p) => p.category === 'mobiles' || p.category === 'electronics'
  );
  const fashionItems = products.filter((p) => p.category === 'fashion');
  const homeAndAppliances = products.filter(
    (p) => p.category === 'home-kitchen' || p.category === 'appliances'
  );

  return (
    <div className="fk-home-page">
      <CategoryBar />

      <div className="fk-home-body">
        <BannerCarousel />

        {loading && products.length === 0 ? (
          <div className="fk-home-loading fk-card">Loading products...</div>
        ) : (
          <>
            <ProductRow
              title="Deals of the Day"
              products={topDeals.length ? topDeals : products}
              showTimer
              showSideBanner
              viewAllLink="/products?category=top-offers"
            />

            <PromoGrid />

            <ProductRow
              title="Best of Mobiles & Electronics"
              products={mobilesAndTech}
              viewAllLink="/products?category=electronics"
            />

            <ProductRow
              title="Fashion Top Picks"
              products={fashionItems}
              viewAllLink="/products?category=fashion"
            />

            <ProductRow
              title="Home, Kitchen & Appliances"
              products={homeAndAppliances}
              viewAllLink="/products?category=home-kitchen"
            />

            <NewsletterBar />
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;
