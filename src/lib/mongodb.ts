import mongoose from "mongoose";

declare global {
  var _upmedsMongoose:
    | {
        conn: typeof mongoose | null;
        promise: Promise<typeof mongoose> | null;
      }
    | undefined;
}

export function isMongoConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export async function connectMongo(): Promise<boolean> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return false;

  if (!global._upmedsMongoose) {
    global._upmedsMongoose = { conn: null, promise: null };
  }

  if (global._upmedsMongoose.conn) {
    return true;
  }

  if (!global._upmedsMongoose.promise) {
    global._upmedsMongoose.promise = mongoose.connect(uri, {
      bufferCommands: false,
    });
  }

  global._upmedsMongoose.conn = await global._upmedsMongoose.promise;
  return true;
}
