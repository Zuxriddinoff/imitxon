import { useUser } from '@/api/hooks/useStudent';
import StudentView from '@/components/student-view/StudentView';
import { memo } from 'react';

const Boys = () => {
      const { getUser } = useUser();
      const { data } = getUser();

      const boys = data?.filter((item:any) => item.gender === "male")
  return (
    <div className="Boys">
      <StudentView data={boys}/>
    </div>
  );
};

export default memo(Boys);