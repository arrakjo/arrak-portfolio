import { Bricolage_Grotesque } from "next/font/google";
import type { AppProps } from "next/app";
import "../styles/globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <div className={`${bricolage.variable} font-sans antialiased`}>
      <Component {...pageProps} />
    </div>
  );
}

export default MyApp;
