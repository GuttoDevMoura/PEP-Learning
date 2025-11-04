import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: "PEP-Learning",
  description: "Portal acadêmico (admin, professor e aluno)",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <div className="mx-auto max-w-7xl p-6">
          {children}
        </div>
        <Toaster richColors closeButton position="top-right" />
      </body>
    </html>
  );
}
