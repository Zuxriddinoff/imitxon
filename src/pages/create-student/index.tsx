import { useUser } from "@/api/hooks/useStudent";
import Box from "@/components/ui/Box";
import Title from "@/components/ui/Title";
import type { RootState } from "@/lib";
import { deleteUser } from "@/lib/Features/StudentSlice";
import { REGIONS } from "@/static";
import { memo, useState, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CreateStudent = () => {
  const editingUser = useSelector((state: RootState) => state.updateSlice.selectedUser)
  const [fname, setFname] = useState(editingUser ? editingUser.first_name : "");
  const [lname, setLname] = useState(editingUser ? editingUser.last_name : "");
  const [region, setRegion] = useState(editingUser ? editingUser.region : "");
  const [gender, setGender] = useState(editingUser ? editingUser.gender : "");

  const dispatch = useDispatch()

  

  const navigate = useNavigate()

  const {createUser, updateUser} = useUser()

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = {
      first_name:fname,
      last_name:lname,
      region,
      gender
    }
    console.log("update user:  ", data);
    
    if(editingUser){
      updateUser.mutate({id: editingUser.id, data}, {
        onSuccess: () => {
          navigate("/students")
          dispatch(deleteUser())
        }
      })
    }else{
      createUser.mutate(data, {
        onSuccess: () => {
          navigate("/students")
        }
      })
    }
    
  }
  return (
    <div>
      <Box>
        <Title>Manage Student</Title>
      </Box>
      <Box>
        <div className="max-w-[600px] w-full">
          <Title className="mb-3">Create</Title>
          <form onSubmit={handleSubmit} action="">
            <input
              value={fname}
              onChange={(e) => setFname(e.target.value)}
              type="text"
              className="w-full border rounded-xl h-10 indent-3 border-slate-200 mb-3"
              placeholder="first name"
            />
            <input
              value={lname}
              onChange={(e) => setLname(e.target.value)}
              type="text"
              className="w-full border rounded-xl h-10 indent-3 border-slate-200 mb-3"
              placeholder="last name"
            />
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
              name=""
              id=""
            >
              <option value="" hidden>
                Gender
              </option>
              <option value="">Male</option>
              <option value="">Female</option>
            </select>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
              name=""
              id=""
            >
              <option value="" hidden>
                Region
              </option>
              {REGIONS?.map((item, inx) => (
                <option key={inx} value={item}>
                  {item}
                </option>
              ))}
            </select>
            <button className="w-full rounded-xl h-10 mb-3 bg-blue-500 text-white">
              Submit
            </button>
          </form>
        </div>
      </Box>
    </div>
  );
};

export default memo(CreateStudent);
