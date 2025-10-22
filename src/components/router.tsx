import { BrowserRouter, Route, Routes } from "react-router-dom";
import MainPage from "../pages/main";
import NotFoundPage from "../pages/notfound";
import Layout from "./layout/mobileWeb/layout";
import LoginPage from "../pages/login";

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<MainPage />} />
          {/* <Route path="room" element={<RoomPage />} /> */}
          <Route path="login" element={<LoginPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;
