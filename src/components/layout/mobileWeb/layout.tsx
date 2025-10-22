import { Outlet } from "react-router-dom";
import { cn } from "cn-func";

const Layout = () => {
  return (
    <div
      className={cn(
        "flex flex-row justify-center",
        "w-full min-h-dvh h-auto bg-gray-50"
      )}
    >
      {/* 페이지 영역 */}
      <div
        className={cn(
          "relative",
          "max-w-[30rem] min-w-[20rem] w-full h-dvh overflow-y-scroll mx-auto bg-white",
          "outline outline-gray-80 outline-offset-0"
        )}
      >
        <Outlet />
        {/* <CenterToast /> */}
      </div>
    </div>
  );
};

export default Layout;
