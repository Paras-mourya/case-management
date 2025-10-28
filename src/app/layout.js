import "./globals.css";
import { CaseProvider } from "@/context/CaseContext";
import { AuthProvider } from "@/context/AuthContext";

export const metadata = {
  title: "Case Management System",
  description: "Manage legal cases efficiently",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <CaseProvider>
            {children}
          </CaseProvider>
        </AuthProvider>
      </body>
    </html>
  );
}