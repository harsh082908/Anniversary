
import "./globals.css";

import BackgroundAudio from "../components/BackgroundAudio";

export const metadata = {
  title: "Happy Anniversary!",
  description: "A special surprise website filled with love, memories, and heartfelt moments just for you💕",
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`antialiased`}>
        <BackgroundAudio />
        {children}
      </body>
    </html>
  );
}
