import { Header } from "@/components/Header";
import { Outlet } from "react-router";

function RootLayout() {
  return (
    <div className="container mx-auto">
      <Header />
      <Outlet />
    </div>
  );
}

export { RootLayout };
