const express = require('express');
const authRoutes = require('./authRoutes');
const helpRequestRoutes = require('./helpRequestRoutes');
const walletRoutes = require('./walletRoutes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/help-requests', helpRequestRoutes);
router.use('/wallet', walletRoutes);

module.exports = router;
