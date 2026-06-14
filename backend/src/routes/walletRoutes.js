const express = require('express');
const { getWalletBalance, getTransactions } = require('../controllers/walletController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getWalletBalance);

router.route('/transactions')
  .get(getTransactions);

module.exports = router;
