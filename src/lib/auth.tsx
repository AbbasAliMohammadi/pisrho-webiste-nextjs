import { PrismaAdapter } from "@auth/prisma-adapter";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "./prisma";
import bcrypt from "bcrypt";
import NextAuth from "next-auth"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" , placeholder:"test"},
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
         try {

          if(!credentials.email || !credentials.password){
            return null;
          }
          const user = await prisma.user.findUnique({
            where: { email: credentials.email.toString()},
          });
            if (!user) {
              return null;
            }
  
          const isValid = await bcrypt.compare(credentials.password.toString(), user.password);
           if (!isValid) {
               return null;
              }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
        };
        } catch (error) {
          return null;
        }
       
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/signin",
  },
  secret: process.env.NEXTAUTH_SECRET,
})
