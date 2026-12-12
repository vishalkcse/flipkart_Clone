import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import api from '../../services/api';
import { fetchProducts } from '../../redux/actions/productActions';
import { loginUser } from '../../redux/actions/authActions';
import { formatCurrency, formatReadableDate, handleImageError } from '../../utils/formatters';
import './AdminPage.css';

const initialProductForm = {
  shortTitle: '',
  longTitle: '',
  brand: '',
  category: 'electronics',
  mrp: '',
  cost: '',
  url: '',
  description: '',
  stock: '25'
};

const AdminPage = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const { products, categories } = useSelector((state) => state.catalog);

  const [activeTab, setActiveTab] = useState('orders');
  const [adminOrders, setAdminOrders] = useState([]);
  const [statusMessage, setStatusMessage] = useState('');
  const [productForm, setProductForm] = useState(initialProductForm);
  const [creating, setCreating] = useState(false);

  const isAdmin = isAuthenticated && user?.role === 'admin';

  const loadAdminOrders = async () => {
    try {
      const { data } = await api.get('/orders/admin/all');
      setAdminOrders(data.orders || []);
    } catch (err) {
      console.error('Failed to load admin orders:', err.message);
    }
  };

  useEffect(() => {
    dispatch(fetchProducts());
    if (isAdmin) {
      loadAdminOrders();
    }
  }, [dispatch, isAdmin]);

  const handleDemoAdminLogin = async () => {
    await dispatch(
      loginUser({
        identifier: 'admin@flipkartclone.in',
        password: 'Admin@123'
      })
    );
  };

  const handleOrderStatusChange = async (orderId, statusType) => {
    try {
      const { data } = await api.patch(`/orders/admin/${orderId}/status`, { statusType });
      setAdminOrders((prev) =>
        prev.map((order) => (order.orderId === orderId ? data.order : order))
      );
      setStatusMessage(`Order ${orderId} updated to "${statusType}".`);
    } catch (err) {
      setStatusMessage(err.response?.data?.message || 'Failed to update order status.');
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      setCreating(true);
      await api.post('/products', productForm);
      setProductForm(initialProductForm);
      setStatusMessage('Product added to catalog successfully.');
      dispatch(fetchProducts());
    } catch (err) {
      setStatusMessage(err.response?.data?.message || 'Failed to create product.');
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await api.delete(`/products/${id}`);
      setStatusMessage('Product deleted from catalog.');
      dispatch(fetchProducts());
    } catch (err) {
      setStatusMessage(err.response?.data?.message || 'Could not delete product.');
    }
  };

  if (!isAdmin) {
    return (
      <div className="fk-admin-gate fk-card">
        <h2>Seller &amp; Store Admin Panel</h2>
        <p>
          Sign in with an administrator account to manage inventory, add products, and update order
          delivery stages.
        </p>
        <button type="button" className="fk-btn-primary" onClick={handleDemoAdminLogin}>
          Sign in with Demo Admin Account
        </button>
      </div>
    );
  }

  const totalRevenue = adminOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  return (
    <div className="fk-admin-page">
      <div className="fk-admin-container">
        <div className="fk-admin-top">
          <div>
            <h1>Seller Admin Dashboard</h1>
            <p>Manage catalog inventory, categories, and customer order fulfillment</p>
          </div>
          <div className="fk-admin-tabs">
            <button
              type="button"
              className={activeTab === 'orders' ? 'active' : ''}
              onClick={() => setActiveTab('orders')}
            >
              Orders ({adminOrders.length})
            </button>
            <button
              type="button"
              className={activeTab === 'products' ? 'active' : ''}
              onClick={() => setActiveTab('products')}
            >
              Products ({products.length})
            </button>
          </div>
        </div>

        <div className="fk-admin-stats">
          <div className="fk-stat-card fk-card">
            <span>Total Products</span>
            <strong>{products.length}</strong>
          </div>
          <div className="fk-stat-card fk-card">
            <span>Total Orders</span>
            <strong>{adminOrders.length}</strong>
          </div>
          <div className="fk-stat-card fk-card">
            <span>Total Revenue</span>
            <strong>{formatCurrency(totalRevenue)}</strong>
          </div>
          <div className="fk-stat-card fk-card">
            <span>Categories</span>
            <strong>{categories.length}</strong>
          </div>
        </div>

        {statusMessage && <div className="fk-admin-banner">{statusMessage}</div>}

        {activeTab === 'orders' && (
          <div className="fk-admin-panel fk-card">
            <h3>Customer Orders</h3>
            {adminOrders.length === 0 ? (
              <p className="fk-admin-empty">No customer orders placed yet.</p>
            ) : (
              <div className="fk-admin-orders-list">
                {adminOrders.map((order) => {
                  const currentStage =
                    [...(order.orderStatus || [])].reverse().find((s) => s.isCompleted)?.type ||
                    'ordered';
                  return (
                    <div key={order.orderId} className="fk-admin-order-row">
                      <div>
                        <strong>{order.orderId}</strong>
                        <div className="fk-admin-sub">
                          Customer: {order.username} &middot; {formatReadableDate(order.createdAt)}
                        </div>
                        <div className="fk-admin-sub">
                          {order.items.map((i) => `${i.title} (x${i.quantity})`).join(', ')}
                        </div>
                      </div>

                      <div className="fk-admin-order-right">
                        <span className="fk-admin-amount">{formatCurrency(order.totalAmount)}</span>
                        <select
                          value={currentStage}
                          onChange={(e) => handleOrderStatusChange(order.orderId, e.target.value)}
                        >
                          <option value="ordered">Ordered</option>
                          <option value="packed">Packed</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {activeTab === 'products' && (
          <div className="fk-admin-products-wrap">
            <form className="fk-admin-form fk-card" onSubmit={handleAddProduct}>
              <h3>Add New Product</h3>
              <div className="fk-admin-form-grid">
                <input
                  type="text"
                  placeholder="Short Title (e.g. Sony Headphones)"
                  value={productForm.shortTitle}
                  onChange={(e) => setProductForm({ ...productForm, shortTitle: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Brand"
                  value={productForm.brand}
                  onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Full Product Title"
                  value={productForm.longTitle}
                  onChange={(e) => setProductForm({ ...productForm, longTitle: e.target.value })}
                  required
                />
                <select
                  value={productForm.category}
                  onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                >
                  <option value="mobiles">Mobiles</option>
                  <option value="electronics">Electronics</option>
                  <option value="fashion">Fashion</option>
                  <option value="home-kitchen">Home &amp; Kitchen</option>
                  <option value="appliances">Appliances</option>
                  <option value="fitness">Beauty &amp; Fitness</option>
                </select>
                <input
                  type="number"
                  placeholder="MRP (Rs.)"
                  value={productForm.mrp}
                  onChange={(e) => setProductForm({ ...productForm, mrp: e.target.value })}
                  required
                />
                <input
                  type="number"
                  placeholder="Selling Price (Rs.)"
                  value={productForm.cost}
                  onChange={(e) => setProductForm({ ...productForm, cost: e.target.value })}
                  required
                />
                <input
                  type="text"
                  placeholder="Image URL (optional)"
                  value={productForm.url}
                  onChange={(e) => setProductForm({ ...productForm, url: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Stock"
                  value={productForm.stock}
                  onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                />
              </div>
              <textarea
                rows={2}
                placeholder="Product description"
                value={productForm.description}
                onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
              />
              <button type="submit" className="fk-btn-primary" disabled={creating}>
                {creating ? 'Adding Product...' : 'Add Product to Catalog'}
              </button>
            </form>

            <div className="fk-admin-panel fk-card">
              <h3>Catalog Inventory</h3>
              <div className="fk-admin-table-wrap">
                <table className="fk-admin-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((prod) => (
                      <tr key={prod.id}>
                        <td>
                          <img
                            src={prod.url}
                            alt={prod.title.shortTitle}
                            className="fk-admin-thumb"
                            onError={handleImageError}
                          />
                        </td>
                        <td>
                          <strong>{prod.title.shortTitle}</strong>
                          <div className="fk-admin-sub">{prod.brand}</div>
                        </td>
                        <td style={{ textTransform: 'capitalize' }}>{prod.category}</td>
                        <td>{formatCurrency(prod.price.cost)}</td>
                        <td>{prod.stock}</td>
                        <td>
                          <button
                            type="button"
                            className="fk-delete-btn"
                            onClick={() => handleDeleteProduct(prod.id)}
                            aria-label="Delete product"
                          >
                            <DeleteOutlineIcon fontSize="small" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
