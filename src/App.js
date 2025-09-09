import React from "react";
import ReactDOM from "react-dom/client";
import { jsx } from "react/jsx-runtime";
import Header from "./components/Header.js"
import Body from "./components/Body.js"
// import { RouterProvider } from "react-router-dom";
import { RouterProvider, createBrowserRouter, Outlet } from "react-router";
import About from "./components/About.js";
import Contact from "./components/Contact.js";
import Error from "./components/Error.js";
import RestaurantMenu from "./components/RestaurantMenu.js";


 //Top container for all app containers
const AppLayout = () => { 
  return (
    <div className="app">
      <Header />
      <Outlet/>
    </div>
  )
}

//Developing our router
const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
    path: "/",
    element: <Body />
  },
      ,
      {
    path: "/about",
    element: <About />
  },
  {
    path: "/contact",
    element: <Contact />
  },
  {
    path: "/contact",
    element: <Contact />
  },
    {
    path: "/restaurant/resID",
    element: <RestaurantMenu />
  },
],
    errorElement: <Error />
  },
]);


//Creating root
 const root = ReactDOM.createRoot(document.getElementById("root"));

//rendering Header under root
 root.render(<RouterProvider router={appRouter} />);