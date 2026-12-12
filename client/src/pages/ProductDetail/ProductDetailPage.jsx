import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import StarIcon from '@mui/icons-material/Star';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import Breadcrumb from '../../components/Common/Breadcrumb';
import ProductCard from '../../components/Common/ProductCard';
import { FLIPKART_ASSURED_BADGE, SUPERCOIN_IMAGE } from '../../data/homeBanners';
import {
  fetchProductDetail,
  fetchProducts,
  submitProductReview
} from '../../redux/actions/productActions';
import { addItemToCart } from '../../redux/actions/cartActions';
import { openLoginModal, toggleWishlistItem } from '../../redux/actions/authActions';
import {
  formatCurrency,
  formatReadableDate,
  getExpectedDeliveryDate,
  handleImageError
} from '../../utils/formatters';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { productDetail: product, detailLoading, products } = useSelector((state) => state.catalog);
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const [selectedSize, setSelectedSize] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });
  const [reviewError, setReviewError] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    dispatch(fetchProductDetail(id));
    if (products.length === 0) {
      dispatch(fetchProducts());
    }
  }, [dispatch, id, products.length]);

  useEffect(() => {
    if (product?.sizes && product.sizes.length > 0) {
      setSelectedSize(product.sizes[0]);
    } else {
      setSelectedSize('');
    }
  }, [product]);

  if (detailLoading || !product) {
    return (
      <div className="fk-detail-loading fk-card">
        {detailLoading ? 'Loading product details...' : 'Product not found.'}
      </div>
    );
  }

  const isWishlisted = (user?.wishlist || []).includes(product.id);
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = async () => {
    await dispatch(addItemToCart(product, 1, selectedSize));
    navigate('/cart');
  };

  const handleBuyNow = async () => {
    await dispatch(addItemToCart(product, 1, selectedSize));
    if (!isAuthenticated) {
      dispatch(openLoginModal());
      return;
    }
    navigate('/checkout');
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      dispatch(openLoginModal());
      return;
    }
    if (!reviewForm.comment.trim()) {
      setReviewError('Please write your review comment.');
      return;
    }

    try {
      setReviewSubmitting(true);
      setReviewError('');
      await dispatch(submitProductReview(product.id, reviewForm));
      setReviewForm({ rating: 5, title: '', comment: '' });
    } catch (err) {
      setReviewError(err.response?.data?.message || 'Could not submit review.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  return (
    <div className="fk-detail-page">
      <div className="fk-detail-shell">
        <Breadcrumb
          items={[
            { label: 'Home', to: '/' },
            { label: product.category, to: `/products?category=${product.category}` },
            { label: product.title.shortTitle }
          ]}
        />

        <div className="fk-detail-main fk-card">
          <div className="fk-detail-left">
            <div className="fk-detail-img-box">
              <button
                type="button"
                className="fk-detail-wishlist"
                onClick={() => dispatch(toggleWishlistItem(product.id))}
                aria-label="Toggle wishlist"
              >
                {isWishlisted ? (
                  <FavoriteIcon style={{ color: '#ff4343' }} />
                ) : (
                  <FavoriteBorderIcon style={{ color: '#9e9e9e' }} />
                )}
              </button>
              <img
                src={product.detailUrl || product.url}
                alt={product.title.longTitle}
                onError={handleImageError}
              />
            </div>

            <div className="fk-detail-cta-row">
              <button type="button" className="fk-btn-cart fk-cta-btn" onClick={handleAddToCart}>
                <ShoppingCartIcon fontSize="small" />
                <span>Add to Cart</span>
              </button>
              <button type="button" className="fk-btn-buy fk-cta-btn" onClick={handleBuyNow}>
                <FlashOnIcon fontSize="small" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>

          <div className="fk-detail-right">
            <div className="fk-detail-brand">{product.brand}</div>
            <h1 className="fk-detail-title">{product.title.longTitle}</h1>

            <div className="fk-detail-rating-bar">
              <span className="rating-badge">
                {Number(product.rating || 4.2).toFixed(1)}
                <StarIcon style={{ fontSize: 12 }} />
              </span>
              <span className="fk-detail-reviews">
                {product.reviewCount || 120} Ratings &amp; {(product.reviews || []).length} Reviews
              </span>
              {product.assured && (
                <img
                  src={FLIPKART_ASSURED_BADGE}
                  alt="Flipkart Assured"
                  className="fk-detail-assured"
                />
              )}
            </div>

            <div className="fk-detail-price-bar">
              <span className="fk-detail-cost">{formatCurrency(product.price.cost)}</span>
              <span className="fk-detail-mrp">{formatCurrency(product.price.mrp)}</span>
              <span className="fk-detail-discount">{product.price.discount}</span>
            </div>

            {product.sizes && product.sizes.length > 0 && (
              <div className="fk-size-selector">
                <span className="fk-section-label">Select Size / Variant</span>
                <div className="fk-size-options">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      className={`fk-size-chip ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="fk-offers-section">
              <div className="fk-section-label">Available offers</div>
              <ul className="fk-offers-list">
                {(product.offers || []).map((offer, idx) => (
                  <li key={idx}>
                    <LocalOfferIcon style={{ fontSize: 16, color: '#00a650', flexShrink: 0 }} />
                    <span>{offer}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="fk-info-table">
              <div className="fk-info-row">
                <span className="fk-info-key">Delivery</span>
                <span className="fk-info-val">
                  <strong>Delivery by {getExpectedDeliveryDate(4)}</strong> | Free above Rs. 500
                </span>
              </div>
              <div className="fk-info-row">
                <span className="fk-info-key">Warranty</span>
                <span className="fk-info-val">Standard Brand Warranty &amp; 7 Days Replacement</span>
              </div>
              <div className="fk-info-row">
                <span className="fk-info-key">Seller</span>
                <span className="fk-info-val">
                  <strong style={{ color: '#2874f0' }}>{product.seller || 'SuperComNet'}</strong>
                  <div className="fk-seller-note">14 Days Return Policy | GST invoice available</div>
                </span>
              </div>
              <div className="fk-info-row">
                <span className="fk-info-key">Highlights</span>
                <ul className="fk-highlights-list">
                  {(product.highlights || []).map((hl, idx) => (
                    <li key={idx}>{hl}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="fk-supercoin-banner">
              <img src={SUPERCOIN_IMAGE} alt="Flipkart SuperCoin" onError={handleImageError} />
            </div>

            <div className="fk-detail-tabs">
              <div className="fk-tab-buttons">
                <button
                  type="button"
                  className={activeTab === 'description' ? 'active' : ''}
                  onClick={() => setActiveTab('description')}
                >
                  Description
                </button>
                <button
                  type="button"
                  className={activeTab === 'specs' ? 'active' : ''}
                  onClick={() => setActiveTab('specs')}
                >
                  Specifications
                </button>
                <button
                  type="button"
                  className={activeTab === 'reviews' ? 'active' : ''}
                  onClick={() => setActiveTab('reviews')}
                >
                  Ratings &amp; Reviews ({(product.reviews || []).length})
                </button>
              </div>

              <div className="fk-tab-panel">
                {activeTab === 'description' && (
                  <p className="fk-desc-text">{product.description}</p>
                )}

                {activeTab === 'specs' && (
                  <table className="fk-specs-table">
                    <tbody>
                      {(product.specifications || []).map((spec, idx) => (
                        <tr key={idx}>
                          <th>{spec.label}</th>
                          <td>{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeTab === 'reviews' && (
                  <div className="fk-reviews-wrap">
                    <form onSubmit={handleReviewSubmit} className="fk-review-form">
                      <h4>Rate this product</h4>
                      <div className="fk-review-form-row">
                        <label>
                          Rating:
                          <select
                            value={reviewForm.rating}
                            onChange={(e) =>
                              setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
                            }
                          >
                            <option value={5}>5 Stars - Excellent</option>
                            <option value={4}>4 Stars - Very Good</option>
                            <option value={3}>3 Stars - Good</option>
                            <option value={2}>2 Stars - Fair</option>
                            <option value={1}>1 Star - Poor</option>
                          </select>
                        </label>
                        <input
                          type="text"
                          placeholder="Review title (optional)"
                          value={reviewForm.title}
                          onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                        />
                      </div>
                      <textarea
                        rows={3}
                        placeholder="Share your experience with this product..."
                        value={reviewForm.comment}
                        onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                      />
                      {reviewError && <p className="fk-review-error">{reviewError}</p>}
                      <button
                        type="submit"
                        className="fk-btn-primary"
                        disabled={reviewSubmitting}
                      >
                        {reviewSubmitting ? 'Submitting...' : 'Submit Review'}
                      </button>
                    </form>

                    <div className="fk-review-list">
                      {(product.reviews || []).length === 0 ? (
                        <p className="fk-no-reviews">No customer reviews yet. Be the first to review!</p>
                      ) : (
                        product.reviews.map((rev, idx) => (
                          <div key={rev.id || idx} className="fk-review-card">
                            <div className="fk-review-head">
                              <span className="rating-badge">
                                {rev.rating} <StarIcon style={{ fontSize: 11 }} />
                              </span>
                              <strong>{rev.title || 'Customer Review'}</strong>
                            </div>
                            <p>{rev.comment}</p>
                            <div className="fk-review-meta">
                              {rev.userName} &middot; {formatReadableDate(rev.createdAt)}
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="fk-related-section fk-card">
            <h2>Similar Products</h2>
            <div className="fk-related-grid">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
