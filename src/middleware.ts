import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/api/auth/signin", // Página por defecto de NextAuth
  },
});

export const config = {
  matcher: ["/dashboard/:path*"], // Proteger todo bajo /dashboard
};
