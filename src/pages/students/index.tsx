import { memo } from "react";
import Box from "@/components/ui/Box";
import Title from "@/components/ui/Title";
import { NavLink } from "react-router-dom";

const Student = () => {

  
  return (
    <div>
      <Box>
        <Title>Student</Title>
      </Box>
        <div className="flex gap-4 mb-4 border-b border-slate-200">
          <NavLink className={({ isActive }) => `${isActive ? "text-blue-500" : ""}`} to={"/students"}>Barchasi</NavLink>
          <NavLink className={({ isActive }) => `${isActive ? "text-blue-500" : ""}`} to={"/students/boys"}>Bollar</NavLink>
          <NavLink className={({ isActive }) => `${isActive ? "text-blue-500" : ""}`} to={"/students/girls"}>Qizlar</NavLink>
        </div>
    </div>
  );
};

export default memo(Student);
