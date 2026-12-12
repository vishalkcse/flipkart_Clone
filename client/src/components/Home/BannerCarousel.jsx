import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { HERO_BANNERS } from '../../data/homeBanners';
import { handleImageError } from '../../utils/formatters';
import './BannerCarousel.css';

const BannerCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? HERO_BANNERS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_BANNERS.length);
  };

  const current = HERO_BANNERS[activeIndex];

  return (
    <div className="fk-banner-carousel">
      <Link to={current.target} className="fk-banner-slide">
        <img
          src={current.url}
          alt={current.alt}
          className="fk-banner-img"
          onError={handleImageError}
        />
      </Link>

      <button
        type="button"
        className="fk-banner-arrow fk-arrow-left"
        onClick={handlePrev}
        aria-label="Previous banner"
      >
        <ChevronLeftIcon />
      </button>

      <button
        type="button"
        className="fk-banner-arrow fk-arrow-right"
        onClick={handleNext}
        aria-label="Next banner"
      >
        <ChevronRightIcon />
      </button>
    </div>
  );
};

export default BannerCarousel;
