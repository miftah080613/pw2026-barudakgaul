import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { prisma } from "./prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  user: {
    additionalFields: {
      // input: false supaya orang tidak bisa daftar sebagai admin
      role: { type: "string", defaultValue: "user", input: false },
    },
  },
  plugins: [nextCookies()], // harus paling akhir
});