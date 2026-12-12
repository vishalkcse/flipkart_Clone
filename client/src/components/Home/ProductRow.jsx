import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { DEAL_SIDE_BANNER } from '../../data/homeBanners';
import { formatCurrency, handleImageError, truncateText } from '../../utils/formatters';
import './ProductRow.css';

const ProductRow = ({
  title,
  products = [],
  showTimer = false,
  showSideBanner = false,
  viewAllLink = '/products'
}) => {
  const trackRef = useRef(null);
  const [secondsLeft, setSecondsLeft] = useState(14 * 3600 + 28 * 60 + 42);

  useEffect(() => {
    if (!showTimer) return undefined;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 12 * 3600));
    }, 1000);
    return () => clearInterval(interval);
  }, [showTimer]);

  const formatTimer = (totalSec) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    return `${String(hrs).padStart(2, '0')} : ${String(mins).padStart(2, '0')} : ${String(secs).padStart(2, '0')} Left`;
  };

  const scrollTrack = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 340,
      behavior: 'smooth'
    });
  };

  if (!products.length) return null;

  return (
    <section className="fk-row-wrapper">
      <div className={`fk-row-main fk-card ${showSideBanner ? 'has-side-banner' : ''}`}>
        <div className="fk-row-header">
          <div className="fk-row-title-group">
            <h2>{title}</h2>
            {showTimer && (
              <span className="fk-deal-timer">
                <AccessTimeIcon style={{ fontSize: 18 }} />
                <span>{formatTimer(secondsLeft)}</span>
              </span>
            )}
          </div>
          <Link to={viewAllLink} className="fk-btn-primary">
            VIEW ALL
          </Link>
        </div>

        <div className="fk-row-carousel-container">
          <button
            type="button"
            className="fk-row-scroll-btn left"
            onClick={() => scrollTrack(-1)}
            aria-label="Scroll left"
          >
            <ChevronLeftIcon />
          </button>

          <div className="fk-row-track" ref={trackRef}>
            {products.map((item) => (
              <Link key={item.id} to={`/product/${item.id}`} className="fk-row-item">
                <div className="fk-row-item-img">
                  <img
                    src={item.url}
                    alt={item.title.shortTitle}
                    onError={handleImageError}
                  />
                </div>
                <div className="fk-row-item-title">
                  {truncateText(item.title.shortTitle, 24)}
                </div>
                <div className="fk-row-item-discount">
                  {item.discountTag || item.price.discount}
                </div>
                <div className="fk-row-item-sub">
                  {formatCurrency(item.price.cost)} &middot; {item.tagline || item.brand}
                </div>
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="fk-row-scroll-btn right"
            onClick={() => scrollTrack(1)}
            aria-label="Scroll right"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>

      {showSideBanner && (
        <Link to="/products?category=top-offers" className="fk-side-banner fk-card">
          <img
            src={DEAL_SIDE_BANNER}
            alt="Special Offers"
            onError={handleImageError}
          />
        </Link>
      )}
    </section>
  );
};

export default ProductRow;
