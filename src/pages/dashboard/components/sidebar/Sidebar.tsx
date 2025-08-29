import { ChartColumn, UserRoundPlus, UsersRound } from "lucide-react";
import { memo } from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-[250px] h-screen overflow-auto bg-white border-r border-slate-200">
      <div className="p-4 flex items-center border-b border-slate-200 h-16 ">
        <div className="text-xl font-bold">Dashboard</div>
      </div>
      <div>
        <NavLink className={({ isActive }) => `${isActive ? "py-3 pl-2 border-l-4 border-blue-500 text-blue-500 mb-2 flex items-center gap-2 hover:bg-gray-100" : "py-3 pl-2 border-l-4 border-transparent mb-2 flex items-center gap-2 hover:bg-gray-100"}`} to={""}> <ChartColumn /> Statistic</NavLink>
        <NavLink className={({ isActive }) => `${isActive ? "py-3 pl-2 border-l-4 border-blue-500 text-blue-500 mb-2 flex items-center gap-2 hover:bg-gray-100" : "py-3 pl-2 border-l-4 border-transparent mb-2 flex items-center gap-2 hover:bg-gray-100"}`} to={"students"}> <UsersRound/> Students</NavLink>
        <NavLink className={({ isActive }) => `${isActive ? "py-3 pl-2 border-l-4 border-blue-500 text-blue-500 mb-2 flex items-center gap-2 hover:bg-gray-100" : "py-3 pl-2 border-l-4 border-transparent mb-2 flex items-center gap-2 hover:bg-gray-100"}`} to={"create-student"}> <UserRoundPlus/> Create Student</NavLink>
      </div>
    </div>
  );
};

export default memo(Sidebar);
