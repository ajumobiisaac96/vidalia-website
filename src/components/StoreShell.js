"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";
import AnnouncementBar from "./AnnouncementBar";
import CartDrawer from "./CartDrawer";
import PromoModal from "./PromoModal";

const AUTH_ROUTES = ["/login", "/register"];

export default function StoreShell({ children }) {
  const pathname = usePathname();
  const isAuth = AUTH_ROUTES.some((r) => pathname.startsWith(r));

  if (isAuth) return <>{children}</>;

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <CartDrawer />
      <PromoModal />
      <main className="flex-grow flex flex-col">{children}</main>
      <Footer />
    </>
  );
}
