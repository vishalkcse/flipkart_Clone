import React from 'react';
import { Link } from 'react-router-dom';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import './Breadcrumb.css';

const Breadcrumb = ({ items = [] }) => {
  return (
    <nav className="fk-breadcrumb" aria-label="Breadcrumb">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.label}>
            {idx > 0 && <ChevronRightIcon style={{ fontSize: 14, color: '#878787' }} />}
            {item.to && !isLast ? (
              <Link to={item.to} className="fk-breadcrumb-link">
                {item.label}
              </Link>
            ) : (
              <span className="fk-breadcrumb-current">{item.label}</span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export default Breadcrumb;
