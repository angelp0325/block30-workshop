import { Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import ActivitiesPage from "./activities/ActivitiesPage";
import SingleActivityPage from "./activities/SingleActivityPage";
import Register from "./auth/Register";
import Login from "./auth/Login";
import Error404 from "./Error404";

export default function App() {
  return (
    <Routes>
      {/* Layout route wraps all nested routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<ActivitiesPage />} />
        <Route path="activities/:id" element={<SingleActivityPage />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  );
}
