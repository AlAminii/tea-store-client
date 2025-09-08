import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'


import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import AddTea from './AddTea.jsx';
import UpdateTea from './UpdateTea.jsx';
import Home from './Home.jsx';
import Users from './Users.jsx';
import MainLayout from './MainLayout.jsx';
import Signup from './Signup.jsx';
import SignIn from './SignIn.jsx';
import Authprovider, { AuthContext } from './Providers/Authprovider.jsx';

const router = createBrowserRouter([
  {
    path:"/",
    element:<MainLayout></MainLayout>,
    children:[
       {
    path: "/",
    element: <Home></Home>,
    loader: ()=>fetch('http://localhost:5000/teas')
  },
  {
    path:'/addtea',
    element:<AddTea></AddTea>
  },
  
  {
    path:'/updattea/:id',
    element:<UpdateTea></UpdateTea>,
    loader: ({params})=>fetch(`http://localhost:5000/teas/${params.id}`)
  },
  {
    path:"/users",
    element:<Users></Users>,
    loader:()=> fetch('http://localhost:5000/users')
  },
  {
    path:"/signup",
    element:<Signup></Signup>,

  },
  {
    path:"/signin",
    element:<SignIn></SignIn>
  }

    ]
  },
 
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
<Authprovider>
    <RouterProvider router={router} />
</Authprovider>
  </StrictMode>,
)
