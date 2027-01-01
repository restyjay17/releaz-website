import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ScrollToTop from "./components/layouts/scroll-to-top";
import AnchorScrollHandler from "./components/layouts/anchor-scroll-handler";

const inter = Inter({
	weight: ["300", "400", "500", "600", "700"],
	subsets: ["latin"],
	variable: "--font-inter",
});

export const metadata: Metadata = {
	title: "Releaz.co",
	description: "Make your business work smarter",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${inter.className} h-full antialiased`}
		>
			<body className="min-h-full flex flex-col">
				{children}
    			<AnchorScrollHandler />
				<ScrollToTop />
			</body>
		</html>
	);
}
