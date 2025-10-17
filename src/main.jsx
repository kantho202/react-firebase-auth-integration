import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { createBrowserRouter, RouterProvider } from "react-router";
import Root from './components/Root/Root.jsx';
import Home from './components/Home/Home.jsx';
import About from './components/About/About.jsx';
import LogIn from './components/Login/LogIn.jsx';
import Register from './components/Register/Register.jsx';
import AuthProvider from './context/AuthContext/AuthProvider.jsx';
import PrivateRoutes from './Routes/PrivateRoutes.jsx';
import Orders from './components/Orders/Orders.jsx';
import Profile from './components/Profile/Profile.jsx';
import DashBoard from './components/DashBoard/DashBoard.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children : [
      {
        path: "about",
        Component :About
      },
      {
        path: "login",
        Component : LogIn
      },
      {
        path: "register",
        Component: Register
      },
      {
        path :"orders",
        element: <PrivateRoutes>
          <Orders></Orders>
        </PrivateRoutes>
      },
      {
        path: "profile",
        element: <PrivateRoutes>
          <Profile></Profile>
        </PrivateRoutes>
      },
      {
        path : "dashboard",
        element: <PrivateRoutes>
          <DashBoard></DashBoard>
        </PrivateRoutes>
      }

    ]
    
  },
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
       <RouterProvider router={router}></RouterProvider>
    </AuthProvider>

  </StrictMode>,
)
