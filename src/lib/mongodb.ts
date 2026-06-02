import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null, mongod: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    let uri = process.env.MONGODB_URI;

    // Use mongodb-memory-server if no URI is provided (great for demos)
    if (!uri) {
      if (!cached.mongod) {
        cached.mongod = await MongoMemoryServer.create();
      }
      uri = cached.mongod.getUri();
      console.log(`Conectado a MongoDB en memoria: ${uri}`);
    }

    cached.promise = mongoose.connect(uri as string, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;
