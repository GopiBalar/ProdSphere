import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import connectDB from '@/lib/mongodb';
import User from '@/utils/models/User';
import bcrypt from 'bcryptjs';

export default NextAuth({
  session: {
    strategy: 'jwt',
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        await connectDB();

        const user = await User.findOne({ email: credentials.email });

        if (!user) {
          throw new Error('User not found');
        }

        const isPasswordCorrect = await bcrypt.compare(credentials.password, user.password);

        if (!isPasswordCorrect) {
          throw new Error('Password is wrong');
        }

        return user;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, account, user }) {
      if (account && user && account.provider === 'google') {
        token.id_token = account.id_token;

        await connectDB();
        const existingUser = await User.find({ email: user.email });
        if (!existingUser || existingUser.length === 0) {
          const newUser = await User.create({
            name: user.name,
            email: user.email,
            provider: 'google',
            image: user.image,
            role: user.role || 'user',
            adminMode: user.adminMode || false,
          });
          token._id = newUser._id;
        } else {
          existingUser.token = account.id_token;
        }
      }
      return token;
    },
    async session({ session, token }) {
      await connectDB();
      const dbUser = await User.findOne({ email: session.user.email });
      if (!dbUser) {
        throw new Error('User not found');
      }
      if (dbUser) {
        session.user = dbUser;
      }
      session.id_token = token.id_token;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
});
