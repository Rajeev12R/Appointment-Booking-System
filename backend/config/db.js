import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      console.error('Error: MONGODB_URI is not defined in .env file');
      console.error('Please add MONGODB_URI to your .env file');
      console.error('Example: MONGODB_URI=mongodb://localhost:27017/hospital-booking');
      process.exit(1);
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    console.error('\nTroubleshooting steps:');
    console.error('1. Make sure MongoDB is running: mongod or brew services start mongodb-community');
    console.error('2. Check your MONGODB_URI in .env file');
    console.error('3. Default MongoDB URI: mongodb://localhost:27017/hospital-booking');
    process.exit(1);
  }
};

export default connectDB;