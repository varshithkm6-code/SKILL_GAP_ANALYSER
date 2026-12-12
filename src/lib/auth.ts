import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { z } from "zod";

export type UserRole = "CANDIDATE" | "COUNSELOR" | "ADMIN";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6),
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  secret: process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || "dev-secret-skillbridge-2026-production-grade",
  trustHost: true,
  session: { strategy: "jwt" },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role: UserRole }).role;
        token.id = user.id;
      }

      return token;
    },

    async session({ session, token }) {
      if (token) {
        (session.user as { id?: string; role?: string }).id =
          token.id as string;

        (session.user as { id?: string; role?: string }).role =
          token.role as UserRole;
      }

      return session;
    },
  },

  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);

        if (!parsed.success) {
          return null;
        }

        try {
          const rawEmail = parsed.data.email.trim();
          const normalizedEmail = rawEmail.toLowerCase();
          const user =
            (await prisma.user.findUnique({
              where: { email: normalizedEmail },
            })) ??
            (rawEmail !== normalizedEmail
              ? await prisma.user.findUnique({ where: { email: rawEmail } })
              : null);

          if (!user || !user.passwordHash) {
            return null;
          }

          const valid = await bcrypt.compare(
            parsed.data.password,
            user.passwordHash
          );

          if (!valid) {
            return null;
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            role: user.role,
          };
        } catch (error) {
          console.error("[AUTH] Database authorize error:", error);
          throw error;
        }
      },
    }),
  ],
});

