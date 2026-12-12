const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const User = require('../models/User');
const { isMongoReady } = require('../config/db');
const { getStore, persistStore } = require('../data/dataStore');
const { JWT_SECRET } = require('../middleware/authMiddleware');

function sanitizeUser(user) {
  return {
    id: user.id || String(user._id),
    firstName: user.firstName,
    lastName: user.lastName,
    username: user.username,
    email: user.email,
    phone: user.phone || '',
    role: user.role || 'user',
    addresses: user.addresses || [],
    wishlist: user.wishlist || []
  };
}

function generateToken(user) {
  return jwt.sign(
    {
      id: user.id || String(user._id),
      username: user.username,
      email: user.email,
      role: user.role || 'user'
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
}

async function signup(req, res) {
  try {
    const { firstName, lastName, username, email, password, phone } = req.body;

    if (!firstName || !lastName || !username || !email || !password) {
      return res.status(400).json({ message: 'All required fields must be filled' });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim().toLowerCase();
    const passwordHash = await bcrypt.hash(password, 10);

    if (isMongoReady()) {
      const existing = await User.findOne({
        $or: [{ email: normalizedEmail }, { username: normalizedUsername }]
      });
      if (existing) {
        return res.status(409).json({ message: 'Username or email is already registered' });
      }
      const created = await User.create({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        username: normalizedUsername,
        email: normalizedEmail,
        passwordHash,
        phone: phone || ''
      });
      const token = generateToken(created);
      return res.status(201).json({ token, user: sanitizeUser(created) });
    }

    const store = getStore();
    const exists = store.users.find(
      (u) => u.email === normalizedEmail || u.username === normalizedUsername
    );
    if (exists) {
      return res.status(409).json({ message: 'Username or email is already registered' });
    }

    const newUser = {
      id: `user-${uuidv4().slice(0, 8)}`,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: normalizedUsername,
      email: normalizedEmail,
      passwordHash,
      phone: phone || '',
      role: 'user',
      addresses: [],
      wishlist: []
    };

    store.users.push(newUser);
    persistStore();

    const token = generateToken(newUser);
    return res.status(201).json({ token, user: sanitizeUser(newUser) });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Signup failed' });
  }
}

async function login(req, res) {
  try {
    const { identifier, email, username, password } = req.body;
    const loginKey = (identifier || email || username || '').trim().toLowerCase();

    if (!loginKey || !password) {
      return res.status(400).json({ message: 'Email/Username and password are required' });
    }

    let user = null;
    if (isMongoReady()) {
      user = await User.findOne({
        $or: [{ email: loginKey }, { username: loginKey }]
      });
    } else {
      const store = getStore();
      user = store.users.find((u) => u.email === loginKey || u.username === loginKey);
    }

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user);
    return res.status(200).json({ token, user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ message: err.message || 'Login failed' });
  }
}

async function getProfile(req, res) {
  try {
    if (isMongoReady()) {
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      return res.json({ user: sanitizeUser(user) });
    }

    const store = getStore();
    const user = store.users.find((u) => u.id === req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    return res.json({ user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function saveAddress(req, res) {
  try {
    const {
      id,
      name,
      mobileNumber,
      pinCode,
      locality,
      address,
      cityDistrictTown,
      state,
      landmark,
      alternatePhone,
      addressType
    } = req.body;

    if (!name || !mobileNumber || !pinCode || !address || !cityDistrictTown || !state) {
      return res.status(400).json({ message: 'Please complete all required address fields' });
    }

    const addressPayload = {
      id: id || `addr-${uuidv4().slice(0, 8)}`,
      name: name.trim(),
      mobileNumber: mobileNumber.trim(),
      pinCode: pinCode.trim(),
      locality: (locality || '').trim(),
      address: address.trim(),
      cityDistrictTown: cityDistrictTown.trim(),
      state: state.trim(),
      landmark: landmark || '',
      alternatePhone: alternatePhone || '',
      addressType: addressType || 'home'
    };

    if (isMongoReady()) {
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      if (id) {
        const idx = user.addresses.findIndex((a) => String(a._id) === id);
        if (idx >= 0) {
          user.addresses[idx] = { ...user.addresses[idx].toObject(), ...addressPayload };
        } else {
          user.addresses.push(addressPayload);
        }
      } else {
        user.addresses.push(addressPayload);
      }
      await user.save();
      return res.status(200).json({ addresses: user.addresses });
    }

    const store = getStore();
    const user = store.users.find((u) => u.id === req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const existingIdx = user.addresses.findIndex((a) => a.id === id);
    if (existingIdx >= 0) {
      user.addresses[existingIdx] = addressPayload;
    } else {
      user.addresses.push(addressPayload);
    }
    persistStore();
    return res.status(200).json({ addresses: user.addresses });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function deleteAddress(req, res) {
  try {
    const { addressId } = req.params;
    if (isMongoReady()) {
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      user.addresses = user.addresses.filter((a) => String(a._id) !== addressId);
      await user.save();
      return res.json({ addresses: user.addresses });
    }

    const store = getStore();
    const user = store.users.find((u) => u.id === req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    user.addresses = user.addresses.filter((a) => a.id !== addressId);
    persistStore();
    return res.json({ addresses: user.addresses });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

async function toggleWishlist(req, res) {
  try {
    const { productId } = req.body;
    if (!productId) return res.status(400).json({ message: 'productId is required' });

    if (isMongoReady()) {
      const user = await User.findById(req.user.id);
      if (!user) return res.status(404).json({ message: 'User not found' });
      const exists = user.wishlist.includes(productId);
      user.wishlist = exists
        ? user.wishlist.filter((id) => id !== productId)
        : [...user.wishlist, productId];
      await user.save();
      return res.json({ wishlist: user.wishlist });
    }

    const store = getStore();
    const user = store.users.find((u) => u.id === req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    const exists = user.wishlist.includes(productId);
    user.wishlist = exists
      ? user.wishlist.filter((id) => id !== productId)
      : [...user.wishlist, productId];
    persistStore();
    return res.json({ wishlist: user.wishlist });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
}

module.exports = {
  signup,
  login,
  getProfile,
  saveAddress,
  deleteAddress,
  toggleWishlist
};
