import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MID_PROMO_BANNERS } from '../../data/homeBanners';
import { handleImageError } from '../../utils/formatters';
import './PromoGrid.css';

export const PromoGrid = () => {
  return (
    <section className="fk-promo-grid">
      {MID_PROMO_BANNERS.map((banner) => (
        <Link key={banner.id} to={banner.target} className="fk-promo-tile fk-card">
          <img
            src={banner.url}
            alt={banner.title}
            onError={handleImageError}
          />
        </Link>
      ))}
    </section>
  );
};

export const NewsletterBar = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="fk-newsletter-box fk-card">
      <div className="fk-newsletter-text">
        <h3>Get Exclusive Offers on Your Email</h3>
        <p>Subscribe to receive price drop alerts and seasonal sale updates</p>
      </div>
      <form className="fk-newsletter-form" onSubmit={handleSubscribe}>
        <input
          type="email"
          placeholder="Enter your email address"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setSubscribed(false);
          }}
          required
        />
        <button type="submit" className="fk-btn-primary">
          {subscribed ? 'Subscribed' : 'Subscribe'}
        </button>
      </form>
    </section>
  );
};
