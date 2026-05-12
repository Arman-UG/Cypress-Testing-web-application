export const metadata = {
  title: "Testing Lab",
  description: "Real-world testing practice app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}