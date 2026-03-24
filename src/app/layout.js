import Navigation from "./components/Navigation";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "sans-serif" }}>
        
        <header style={{ backgroundColor: "#0070f3", color: "white", padding: "1.5rem", textAlign: "center" }}>
          <h1>Knowledge Portal</h1>
        </header>

        <Navigation />

        <main style={{ padding: "2rem", minHeight: "80vh" }}>
          {children}
        </main>

      </body>
    </html>
  );
}