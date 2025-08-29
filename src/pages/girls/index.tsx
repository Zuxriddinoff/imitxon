import { useUser } from '@/api/hooks/useStudent';
import StudentView from '@/components/student-view/StudentView';
import { memo } from 'react';

const Girls = () => {
      const { getUser } = useUser();
      const { data } = getUser();

      const girls = data?.filter((item:any) => item.gender === "female")
  return (
    <div className="Boys">
      <StudentView data={girls}/>
    </div>
  );
};

export default memo(Girls);