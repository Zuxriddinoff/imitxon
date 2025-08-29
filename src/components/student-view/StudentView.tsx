import { memo, type FC } from "react";
import { SquarePen, Trash } from "lucide-react";
import type { IUser } from "@/types";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { selectUser } from "@/lib/Features/StudentSlice";
import { useUser } from "@/api/hooks/useStudent";

const StudentView: FC<any> = ({ data }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const {deleteuser} = useUser()

  const handleDelete = (id:any) => {
    deleteuser.mutate(id)
  }

  const handleupdate = (item:IUser) => {
    dispatch(selectUser(item))
    navigate("/create-student")
  }
  return (
    <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-1 gap-3">
      {data?.map((item: IUser) => (
        <div key={item.id} className="border border-slate-200 p-4 rounded-xl text-center">
          <div className="relative">
            <div className="size-20 rounded-full grid place-items-center bg-slate-200 mx-auto">
              <span className="text-4xl font-bold text-slate-400">{item.first_name.split("")[0]}</span>
            </div>
            <div className="absolute top-0 right-0 flex flex-col gap-3">
              <button onClick={() => handleDelete(item.id)} className="cursor-pointer">
                <Trash className="size-5 text-red-500" />
              </button>
              <button onClick={() => handleupdate(item)} className="cursor-pointer">
                <SquarePen className="size-5 text-green-600" />
              </button>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="font-bold">{item.first_name} {item.last_name}</h3>
            <p>{item.region}</p>
          </div>
        </div>
      ))}
      {/* <div className="border border-slate-200 p-4 rounded-xl text-center">
        <div className="relative">
          <div className="size-20 rounded-full grid place-items-center bg-slate-200 mx-auto">
            <span className="text-4xl font-bold text-slate-400">A</span>
          </div>
          <div className="absolute top-0 right-0 flex flex-col gap-3">
            <button className="cursor-pointer">
              <Trash className="size-5 text-red-500" />
            </button>
            <button className="cursor-pointer">
              <SquarePen className="size-5 text-green-600" />
            </button>
          </div>
        </div>
        <div className="mt-4">
          <h3 className="font-bold">Akmal Azimov</h3>
          <p>Samarkand</p>
        </div>
      </div> */}
    </div>
  );
};

export default memo(StudentView);
