import { Footer } from "@/components/footer";
import { HeaderLogin } from "@/components/header-login";
import { Outlet } from "react-router";

export default function RootLayout() {
  return (
    <div className="w-full flex justify-center items-center bg-gray-100 flex-col">
      <HeaderLogin />
      <Outlet />
      <Footer />
    </div>
  );
}
