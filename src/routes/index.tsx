import RootLayout from "@/app/layout/root";
import { Home } from "@/app/pages";
import PostDetail from "@/app/pages/details";
import { Routes, Route } from "react-router";

export const RoutesApp = () => {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="/post" element={<PostDetail />} />
      </Route>
    </Routes>
  );
};
