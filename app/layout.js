import "@uiw/react-md-editor/markdown-editor.css";
import "@uiw/react-markdown-preview/markdown.css";

import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "../components/header";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { Toaster } from "sonner";


const inter = Inter({subsets:["latin"]});


export const metadata = {
  title: "Tensai - AI Interview Coach",
  description: "Tensai",
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider appearance={{
      baseTheme:dark,
    }}>
    <html lang="en"suppressHydrationWarning>
      <body
        className={`${inter.className}`}
      >
         <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {/* Header */}
            <Header>This App is in Production Mode.</Header>
          <main className="min-h-screen">{children}</main> 
          <Toaster richColors />
          {/* Footer */}
          <footer className="bg-muted/50 py-12">
            <div className="container mx-auto px-4 text-center">
            <p>Made with ❤️ by Rahul Singh </p>
            </div>
            </footer>
          </ThemeProvider>
      </body>
    </html>
        </ClerkProvider>
  );
}
