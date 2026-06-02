import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: 'Acceso Médico',
      credentials: {
        username: { label: "Usuario", type: "text", placeholder: "medico" },
        password: { label: "Contraseña", type: "password" }
      },
      async authorize(credentials) {
        // Validación básica (hardcoded) para la demo
        if (credentials?.username === "medico" && credentials?.password === "triaje123") {
          return { id: "1", name: "Dr. Médico", role: "doctor" };
        }
        return null;
      }
    })
  ],
  session: {
    strategy: "jwt" as const,
  },
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
