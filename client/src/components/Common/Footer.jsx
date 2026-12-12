import React from 'react';
import { Link } from 'react-router-dom';
import StorefrontIcon from '@mui/icons-material/Storefront';
import CardGiftcardIcon from '@mui/icons-material/CardGiftcard';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="fk-footer">
      <div className="fk-footer-grid">
        <div className="fk-footer-col">
          <h4>ABOUT</h4>
          <Link to="/products">Contact Us</Link>
          <Link to="/products">About Us</Link>
          <Link to="/products">Careers</Link>
          <Link to="/products">Flipkart Stories</Link>
          <Link to="/products">Press</Link>
          <Link to="/products">Corporate Information</Link>
        </div>

        <div className="fk-footer-col">
          <h4>HELP</h4>
          <Link to="/orders">Payments</Link>
          <Link to="/orders">Shipping</Link>
          <Link to="/orders">Cancellation &amp; Returns</Link>
          <Link to="/products">FAQ</Link>
          <Link to="/products">Report Infringement</Link>
        </div>

        <div className="fk-footer-col">
          <h4>CONSUMER POLICY</h4>
          <Link to="/products">Cancellation &amp; Returns</Link>
          <Link to="/products">Terms Of Use</Link>
          <Link to="/products">Security</Link>
          <Link to="/products">Privacy</Link>
          <Link to="/products">Sitemap</Link>
          <Link to="/products">EPR Compliance</Link>
        </div>

        <div className="fk-footer-col">
          <h4>SOCIAL</h4>
          <a href="#facebook" onClick={(e) => e.preventDefault()}>Facebook</a>
          <a href="#twitter" onClick={(e) => e.preventDefault()}>Twitter</a>
          <a href="#youtube" onClick={(e) => e.preventDefault()}>YouTube</a>
        </div>

        <div className="fk-footer-col fk-footer-divider">
          <h4>Mail Us:</h4>
          <p>
            Flipkart Clone Internet Store,
            <br />
            Tech Park Avenue, Sector 62,
            <br />
            New Delhi, 110001,
            <br />
            India
          </p>
        </div>

        <div className="fk-footer-col">
          <h4>Registered Office Address:</h4>
          <p>
            Flipkart Clone Storefront,
            <br />
            Developed by Vishal Kumar,
            <br />
            New Delhi, India
            <br />
            Telephone: 1800 202 9898
          </p>
        </div>
      </div>

      <div className="fk-footer-bottom">
        <div className="fk-footer-bottom-links">
          <Link to="/admin">
            <StorefrontIcon style={{ fontSize: 16, color: '#ffe500' }} />
            <span>Become a Seller</span>
          </Link>
          <span>
            <CampaignOutlinedIcon style={{ fontSize: 16, color: '#ffe500' }} />
            <span>Advertise</span>
          </span>
          <span>
            <CardGiftcardIcon style={{ fontSize: 16, color: '#ffe500' }} />
            <span>Gift Cards</span>
          </span>
          <span>
            <HelpOutlineIcon style={{ fontSize: 16, color: '#ffe500' }} />
            <span>Help Center</span>
          </span>
        </div>
        <div className="fk-footer-copy">
          &copy; {new Date().getFullYear()} Flipkart Clone | Developed by Vishal Kumar
        </div>
      </div>
    </footer>
  );
};

export default Footer;
