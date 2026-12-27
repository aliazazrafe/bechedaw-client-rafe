import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { createAuthMiddleware, APIError } from 'better-auth/api';
import { jwt } from 'better-auth/plugins';
import { MongoClient } from 'mongodb';
import dns from 'node:dns';

dns.setServers(['8.8.8.8', '1.1.1.1']);
dns.promises.setServers(['8.8.8.8', '1.1.1.1']);

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db),
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,
  trustedOrigins: [process.env.BETTER_AUTH_URL],
  emailAndPassword: { enabled: true, minPasswordLength: 6 },
  socialProviders: process.env.GOOGLE_CLIENT_ID ? { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } } : {},
  user: {
    modelName: 'users',
    additionalFields: {
      role: { type: 'string', defaultValue: 'user', input: true },
      sellerStatus: { type: 'string', required: false, input: false },
      phone: { type: 'string', required: false }, address: { type: 'string', required: false },
      businessName: { type: 'string', required: false }, businessDescription: { type: 'string', required: false },
      isBanned: { type: 'boolean', defaultValue: false, input: false },
    },
  },
  databaseHooks: { user: { create: { before: async (u) => {
    const role = u.role === 'seller' ? 'seller' : 'user';
    return { data: { ...u, role, sellerStatus: role === 'seller' ? 'pending' : undefined, isBanned: false } };
  } } } },
  hooks: { before: createAuthMiddleware(async (ctx) => {
    if (ctx.path === '/sign-up/email') {
      const p = ctx.body?.password || '';
      if (!/[a-z]/.test(p) || !/[A-Z]/.test(p) || p.length < 6) throw new APIError('BAD_REQUEST', { message: 'Password needs 6+ chars with upper and lower case letters' });
    }
  }) },
  plugins: [jwt()],
});