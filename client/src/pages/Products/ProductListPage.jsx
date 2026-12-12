import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import Breadcrumb from '../../components/Common/Breadcrumb';
import ProductCard from '../../components/Common/ProductCard';
import { fetchProducts } from '../../redux/actions/productActions';
import './ProductListPage.css';

const PRICE_RANGES = [
  { label: 'All Prices', min: '', max: '' },
  { label: 'Under Rs. 1,000', min: 0, max: 1000 },
  { label: 'Rs. 1,000 - Rs. 5,000', min: 1000, max: 5000 },
  { label: 'Rs. 5,000 - Rs. 15,000', min: 5000, max: 15000 },
  { label: 'Above Rs. 15,000', min: 15000, max: '' }
];

const SORT_OPTIONS = [
  { id: 'popularity', label: 'Popularity' },
  { id: 'price_asc', label: 'Price -- Low to High' },
  { id: 'price_desc', label: 'Price -- High to Low' },
  { id: 'discount', label: 'Discount' }
];

const ProductListPage = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories, loading } = useSelector((state) => state.catalog);

  const activeCategory = searchParams.get('category') || 'all';
  const activeSubCategory = searchParams.get('subCategory') || '';
  const searchQuery = searchParams.get('search') || '';

  const [priceRangeIdx, setPriceRangeIdx] = useState(0);
  const [minRating, setMinRating] = useState('');
  const [ramFilter, setRamFilter] = useState('');
  const [assuredOnly, setAssuredOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popularity');

  useEffect(() => {
    const selectedRange = PRICE_RANGES[priceRangeIdx] || PRICE_RANGES[0];
    dispatch(
      fetchProducts({
        category: activeCategory,
        subCategory: activeSubCategory,
        search: searchQuery,
        minPrice: selectedRange.min,
        maxPrice: selectedRange.max,
        minRating,
        ram: ramFilter,
        assured: assuredOnly ? 'true' : '',
        sort: sortBy
      })
    );
  }, [
    dispatch,
    activeCategory,
    activeSubCategory,
    searchQuery,
    priceRangeIdx,
    minRating,
    ramFilter,
    assuredOnly,
    sortBy
  ]);

  const handleCategoryChange = (slug) => {
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') {
      next.delete('category');
    } else {
      next.set('category', slug);
    }
    next.delete('subCategory');
    setRamFilter('');
    setSearchParams(next);
  };

  const handleClearFilters = () => {
    setPriceRangeIdx(0);
    setMinRating('');
    setRamFilter('');
    setAssuredOnly(false);
    setSortBy('popularity');
    setSearchParams({});
  };

  const headingLabel = searchQuery
    ? `Search results for "${searchQuery}"`
    : activeSubCategory
    ? `${activeCategory} / ${activeSubCategory}`
    : activeCategory === 'all'
    ? 'All Products'
    : activeCategory.replace(/-/g, ' ');

  return (
    <div className="fk-store-page">
      <div className="fk-store-container">
        <aside className="fk-filter-sidebar fk-card">
          <div className="fk-filter-header">
            <span>Filters</span>
            <button type="button" className="fk-clear-btn" onClick={handleClearFilters}>
              CLEAR ALL
            </button>
          </div>

          <div className="fk-filter-section">
            <h4>CATEGORIES</h4>
            <label className="fk-filter-option">
              <input
                type="radio"
                name="category"
                checked={activeCategory === 'all'}
                onChange={() => handleCategoryChange('all')}
              />
              <span>All Categories</span>
            </label>
            {categories.map((cat) => (
              <label key={cat.id} className="fk-filter-option">
                <input
                  type="radio"
                  name="category"
                  checked={activeCategory === cat.slug}
                  onChange={() => handleCategoryChange(cat.slug)}
                />
                <span>{cat.name}</span>
              </label>
            ))}
          </div>

          <div className="fk-filter-section">
            <h4>PRICE</h4>
            {PRICE_RANGES.map((range, idx) => (
              <label key={range.label} className="fk-filter-option">
                <input
                  type="radio"
                  name="priceRange"
                  checked={priceRangeIdx === idx}
                  onChange={() => setPriceRangeIdx(idx)}
                />
                <span>{range.label}</span>
              </label>
            ))}
          </div>

          <div className="fk-filter-section">
            <h4>CUSTOMER RATINGS</h4>
            {[
              { label: 'All Ratings', value: '' },
              { label: '4★ & above', value: '4' },
              { label: '3★ & above', value: '3' }
            ].map((opt) => (
              <label key={opt.label} className="fk-filter-option">
                <input
                  type="radio"
                  name="ratingFilter"
                  checked={minRating === opt.value}
                  onChange={() => setMinRating(opt.value)}
                />
                <span>{opt.label}</span>
              </label>
            ))}
          </div>

          {activeCategory === 'mobiles' && (
            <div className="fk-filter-section">
              <h4>RAM</h4>
              {['', '6 GB', '4 GB', '3 GB'].map((ram) => (
                <label key={ram || 'all-ram'} className="fk-filter-option">
                  <input
                    type="radio"
                    name="ramFilter"
                    checked={ramFilter === ram}
                    onChange={() => setRamFilter(ram)}
                  />
                  <span>{ram || 'All RAM'}</span>
                </label>
              ))}
            </div>
          )}

          <div className="fk-filter-section">
            <label className="fk-filter-option">
              <input
                type="checkbox"
                checked={assuredOnly}
                onChange={(e) => setAssuredOnly(e.target.checked)}
              />
              <span>Flipkart Assured Only</span>
            </label>
          </div>
        </aside>

        <main className="fk-store-main fk-card">
          <div className="fk-store-top">
            <Breadcrumb
              items={[
                { label: 'Home', to: '/' },
                { label: 'Products', to: '/products' },
                { label: headingLabel }
              ]}
            />
            <div className="fk-store-heading">
              <h1>{headingLabel}</h1>
              <span>({products.length} products found)</span>
            </div>

            <div className="fk-sort-bar">
              <span className="fk-sort-label">Sort By</span>
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`fk-sort-tab ${sortBy === opt.id ? 'active' : ''}`}
                  onClick={() => setSortBy(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="fk-store-empty">Loading matching products...</div>
          ) : products.length === 0 ? (
            <div className="fk-store-empty">
              <p>No products matched your selected filters.</p>
              <button type="button" className="fk-btn-primary" onClick={handleClearFilters}>
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="fk-product-grid">
              {products.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductListPage;
