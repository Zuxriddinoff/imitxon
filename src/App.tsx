import { memo } from "react";
import { useRoutes } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import Statistic from "./pages/statistic";
import CreateStudent from "./pages/create-student";
import Layout from "./pages/layout";
import All from "./pages/all";
import Boys from "./pages/boys";
import Girls from "./pages/girls";

const App = () => {
  return useRoutes([
    {
      path: "/",
      element: <Dashboard />,
      children: [
        { index: true, element: <Statistic /> },
        { path: "students", element: <Layout/>, children: [
          {
            index:true, element:<All/>
          },
          {
            path:"boys", element:<Boys/>
          },
          {
            path:"girls", element:<Girls/>
          }
        ]},
        { path: "create-student", element: <CreateStudent /> },
      ],
    },
  ]);
};

export default memo(App);
