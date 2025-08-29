import Box from "@/components/ui/Box";
import { memo } from "react";
import { Outlet } from "react-router-dom";
import Students from "../students";

const Layout = () => {
  return (
    <div className="Layout">
      <Box>
        <Students />
        <main>
          <Outlet />
        </main>
      </Box>
    </div>
  );
};

export default memo(Layout);
