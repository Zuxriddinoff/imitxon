import { useUser } from "@/api/hooks/useStudent";
import StudentView from "@/components/student-view/StudentView";
import { memo } from "react";

const All = () => {
  const { getUser } = useUser();
  const { data } = getUser();
  return (
    <div className="All">
      <StudentView data={data} />
    </div>
  );
};

export default memo(All);
