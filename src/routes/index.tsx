import { Home } from "@/app/pages";
import { Routes, Route } from "react-router";

export const RoutesApp = () => {
  return (
    <Routes>
      <Route index element={<Home />} />
    </Routes>
  );
};
