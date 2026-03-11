import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootRoute from "./routes/RootRoute";
import TestRoute from "./routes/TestRoute";
import SignOutRoute from "./routes/SignOutRoute";
import SignUpRoute from "./routes/SignUpRoute";
import SignInRoute from "./routes/SignInRoute";
import HomeRoute from "./routes/HomeRoute";
import EditorRoute from "./routes/EditorRoute";
import RepositoriesSearchRoute from "./routes/RepositoriesSearchRoute";
import NotFound from "./routes/NotFoundRoute";
// import { useState } from 'react';
// import ProductList from './components/products/ProductList';
// import UserFrom from './components/users/UserForm';
// import UserList from './components/users/UserList';

// export default function App() {
//   const [users,setUsers] = useState([])

//   const onAddUser = (user)=>{
//     setUsers([...users,user])
//   }
//   return (
//     <div>
//       <ProductList />
//       <UserFrom onAddUser={onAddUser}/>
//       <hr/>
//       <UserList users={users}/>

//     </div>
//   );
// }

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootRoute />,
    children: [
      {
        path: "test",
        element: <TestRoute />,
      },
      {
        path: "signout",
        element: <SignOutRoute />,
      },
      {
        path: "signup",
        element: <SignUpRoute />,
      },
      {
        path: "signin",
        element: <SignInRoute />,
      },
      {
        path: "",
        element: <HomeRoute />,
      },
      {
        path: "repositories/:owner/:repoName/*",
        element: <EditorRoute />,
      },
      {
        path: "repositories",
        element: <RepositoriesSearchRoute />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
