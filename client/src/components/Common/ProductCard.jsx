import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import StarIcon from '@mui/icons-material/Star';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { FLIPKART_ASSURED_BADGE } from '../../data/homeBanners';
import { toggleWishlistItem } from '../../redux/actions/authActions';
import { formatCurrency, handleImageError, truncateText } from '../../utils/formatters';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const wishlist = user?.wishlist || [];
  const isWishlisted = wishlist.includes(product.id);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlistItem(product.id));
  };

  return (
    <div className="fk-product-card">
      <button
        type="button"
        className="fk-wishlist-btn"
        onClick={handleWishlist}
        aria-label="Toggle wishlist"
      >
        {isWishlisted ? (
          <FavoriteIcon style={{ fontSize: 18, color: '#ff4343' }} />
        ) : (
          <FavoriteBorderIcon style={{ fontSize: 18, color: '#c2c2c2' }} />
        )}
      </button>

      <Link to={`/product/${product.id}`} className="fk-product-card-link">
        <div className="fk-product-img-wrap">
          <img
            src={product.url}
            alt={product.title.shortTitle}
            onError={handleImageError}
          />
        </div>

        <div className="fk-product-brand">{product.brand}</div>
        <div className="fk-product-title" title={product.title.longTitle}>
          {truncateText(product.title.longTitle, 46)}
        </div>

        <div className="fk-product-rating-row">
          <span className="rating-badge">
            {Number(product.rating || 4.2).toFixed(1)}
            <StarIcon style={{ fontSize: 11 }} />
          </span>
          <span className="fk-review-count">({product.reviewCount || 120})</span>
          {product.assured && (
            <img
              src={FLIPKART_ASSURED_BADGE}
              alt="Flipkart Assured"
              className="fk-assured-mini"
            />
          )}
        </div>

        <div className="fk-product-price-row">
          <span className="fk-price-cost">{formatCurrency(product.price.cost)}</span>
          <span className="fk-price-mrp">{formatCurrency(product.price.mrp)}</span>
          <span className="fk-price-discount">{product.price.discount}</span>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
