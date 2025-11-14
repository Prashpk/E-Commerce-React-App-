import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import Cart from './components/Cart.jsx';
import Products from './components/Products.jsx';
import {createBrowserRouter, RouterProvider} from "react-router-dom";

const router = createBrowserRouter(
  [
    {
      path:"/",
      element:<App/>,
      children: [
        { path:"/cart",  element:<Cart/> },
        { path: 'products', element: <Products /> },
      ]
    }
  ]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
