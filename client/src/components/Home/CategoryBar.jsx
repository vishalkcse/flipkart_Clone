import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { handleImageError } from '../../utils/formatters';
import './CategoryBar.css';

const CategoryBar = () => {
  const { categories } = useSelector((state) => state.catalog);

  return (
    <section className="fk-cat-bar-wrap">
      <div className="fk-cat-bar">
        {categories.map((cat) => (
          <Link
            key={cat.id}
            to={`/products?category=${cat.slug}`}
            className="fk-cat-item"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="fk-cat-img"
              onError={handleImageError}
            />
            <span className="fk-cat-label">{cat.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryBar;
