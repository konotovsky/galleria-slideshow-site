import { BrowserRouter, Routes, Route } from "react-router";
import { RootLayout } from "@/components/layouts/RootLayout";
import { Home } from "@/components/pages/Home";
import { Slide } from "@/components/pages/Slide";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="slideshow/:slideId" element={<Slide />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
