import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import './CategoryMenu.css';

const CategoryMenu = () => {
  const { categories } = useSelector((state) => state.catalog);

  if (!categories || categories.length === 0) {
    return null;
  }

  return (
    <div className="fk-menu-header">
      <ul className="fk-menu-list">
        {categories.map((cat) => (
          <li key={cat.id} className="fk-menu-item">
            <Link to={`/products?category=${cat.slug}`} className="fk-menu-trigger">
              <span>{cat.name}</span>
              {cat.children && cat.children.length > 0 && (
                <ExpandMoreIcon style={{ fontSize: 15 }} />
              )}
            </Link>

            {cat.children && cat.children.length > 0 && (
              <ul className="fk-submenu">
                {cat.children.map((sub) => (
                  <li key={sub.slug}>
                    <Link
                      to={`/products?category=${cat.slug}&subCategory=${sub.slug}`}
                      className="fk-submenu-link"
                    >
                      {sub.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryMenu;
