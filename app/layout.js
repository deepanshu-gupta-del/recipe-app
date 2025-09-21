import AuthProvider from "@/context/AuthContext";
import Header from "../components/Header";

export const metadata = {
  title: "Recipe App",
  description: "A simple recipe app with authentication",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Header />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
