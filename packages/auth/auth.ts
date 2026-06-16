import NextAuth, { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { prisma } from "@repo/db";
export const authOptions:NextAuthOptions = {
    adapter: PrismaAdapter(prisma),
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
        GithubProvider({
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        }),
    ],
    session:{
        strategy:"database"
    },
    pages:{
        signIn:"/login",
        signOut:"/logout",
    },
    callbacks:{
        async session({ session, user }) {
            if (session.user) {
                session.user.id= user.id as string;
                
            }
            return session;
        },
    },
};
export default NextAuth(authOptions);