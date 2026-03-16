import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@/lib/prisma";
import Google from "next-auth/providers/google"
import { Role } from "./generated/prisma/enums";
export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  secret: process.env.AUTH_SECRET,  
  providers: [Google],
  callbacks: {
    async jwt({ token }) {
      if (!token.email) return token;
      const user = await prisma.user.findUnique({
        where: { email: token.email },
        select: { role: true },
      });

      if (user) {
        token.role = user.role;
      }

      return token;
    },
    session({ session, token }) {
      if (session.user && token.role) {
        session.user.role = token.role as Role;
      }
      return session;
    },
  },
});
