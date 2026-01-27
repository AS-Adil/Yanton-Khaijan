import { Geist, Geist_Mono, Poppins,  } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import CartProvider from "@/context/CartProvider";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins =Poppins({
  weight:["400", "500", "700"],
  subsets: ["latin"],

})

// export const metadata = {
//   title: "Yanton Khaijan",
//   description: "Best Fast Food",
// };

export const metadata = {
  title: {
    default:"Yanton Khaijan",
    template:"%s | Yanton Khaijan"
  },
  description: "Best Fast Food",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        // className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        className={`${poppins.className} antialiased`}
      >
        <header className="flex justify-between gap-5 px-5 py-2 bg-stone-800">
          <Link href={"/"}>
            {" "}
            {/* <img src="/logo.png" alt="" className="w-[120px]" /> */}
            <Image width={120} height={30} src="/logo.png" alt="" className="w-[120px]" />
          </Link>

          <div className="flex items-center gap-2">
            <Link prefetch={false} className="btn" href={"/foods"}>
              Foods
            </Link>
            <Link className="btn" href={"/reviews"}>
              Reviews
            </Link>
          </div>
        </header>

        <main className="py-8 px-5">
          <CartProvider>{children}</CartProvider>
        </main>
      </body>
    </html>
  );
}
