const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');
const HelpRequest = require('./src/models/HelpRequest');
const Answer = require('./src/models/Answer');
const WalletTransaction = require('./src/models/WalletTransaction');

dotenv.config();

const usersData = [
  {
    name: 'Student A',
    email: 'studenta@example.com',
    password: 'password123',
    walletBalance: 1000
  },
  {
    name: 'Student B',
    email: 'studentb@example.com',
    password: 'password123',
    walletBalance: 500
  },
  {
    name: 'Student C',
    email: 'studentc@example.com',
    password: 'password123',
    walletBalance: 300
  }
];

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await User.deleteMany();
    await HelpRequest.deleteMany();
    await Answer.deleteMany();
    await WalletTransaction.deleteMany();

    const createdUsers = await User.create(usersData);
    
    // Generate Help Requests
    const requestsData = [];
    for (let i = 1; i <= 10; i++) {
      requestsData.push({
        title: `Help Request ${i}`,
        description: `I need help with problem ${i}`,
        bountyAmount: Math.floor(Math.random() * 50) + 10,
        createdBy: createdUsers[0]._id // Student A creates requests
      });
    }
    const createdRequests = await HelpRequest.create(requestsData);

    // Generate Answers
    const answersData = [];
    for (let i = 0; i < 20; i++) {
      answersData.push({
        requestId: createdRequests[i % 10]._id,
        helperId: createdUsers[1]._id, // Student B answers
        content: `Here is the solution for request ${i % 10}`
      });
    }
    await Answer.create(answersData);

    console.log('Data Imported...');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

connectDB().then(() => {
  importData();
});
