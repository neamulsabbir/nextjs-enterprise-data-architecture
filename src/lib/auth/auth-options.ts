import type { NextAuthOptions, User } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { randomUUID } from "crypto";

type DemoUser = User & {
	accessToken: string;
	refreshToken: string;
	accessTokenExpires: number;
};

/**
 * NextAuth is **server** configuration. Tokens never leave the session in plain text
 * from components—UI reads `useSession()`. The axios layer reads the same session
 * in the browser to attach the bearer. Replace `authorize` with your IdP/REST.
 */
export const authOptions: NextAuthOptions = {
	providers: [
		CredentialsProvider({
			name: "Credentials",
			credentials: {
				email: { label: "Email", type: "text" },
				password: { label: "Password", type: "password" },
			},
			async authorize(credentials): Promise<DemoUser | null> {
				// This runs only on the server. Wire to your own auth + password checks.
				if (!credentials?.email) {
					return null;
				}
				// Intentional mock: real apps issue tokens from an auth service or IdP.
				const sub = randomUUID();
				const accessToken = `mock-access-${sub.slice(0, 8)}`;
				const refreshToken = `mock-refresh-${sub.slice(0, 8)}`;
				const accessTokenExpires = Date.now() + 15 * 60 * 1000;
				return {
					id: sub,
					name: "Demo",
					email: String(credentials.email),
					accessToken,
					refreshToken,
					accessTokenExpires,
				};
			},
		}),
	],
	session: { strategy: "jwt" },
	secret: process.env.NEXTAUTH_SECRET,
	pages: {},
	callbacks: {
		async jwt({ token, user }) {
			if (user) {
				const u = user as DemoUser;
				token.accessToken = u.accessToken;
				token.refreshToken = u.refreshToken;
				token.accessTokenExpires = u.accessTokenExpires;
			}
			return token;
		},
		async session({ session, token }) {
			if (token.accessToken) {
				session.accessToken = String(token.accessToken);
			}
			if (token.refreshToken) {
				session.refreshToken = String(token.refreshToken);
			}
			if (token.error) {
				session.error = String(token.error);
			}
			return session;
		},
	},
};
