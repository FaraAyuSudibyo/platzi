import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Products from "../pages/Products";
import Template from "../Template";
import Dashboard from "../pages/Dashboard";
import CategoryProducts from "../pages/CategoryProducts";
import Login from "../pages/Login";
import Cart from "../pages/Cart";
import { auth } from "../middleware/auth";
import { login } from "../middleware/auth";
import Checkout from "../pages/Checkout";



// variable yang menyimpan daftar routing, di export biar bisa dipake di file lain
// path url element tampilan 
//  createBrowserRouter nambahin routing 
export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />,
        // mengisi ke outlet di template.jsx
        children: [
            {
                path: "/", //url path 
                element: <App/>, //file yang akan ditampilkan 
            },
            {
                path: "/products", 
                element: <Products />
            },
            {
                path:"/dashboard", 
                element: <Dashboard />
            },
            {
                // path dinamis (:) mengirim data 
                path:"/products/category/:categoryId",
                element:<CategoryProducts/>
            },
        ]
    },
    {
        path: "/",
        element: <Template />,
        // memanggil middleware sebelum menjalankan path didalam sini 
        loader: auth,
        children: [
            {
                path: "/cart", 
                element: <Cart />
            }, 
            {
                path: "/checkout", 
                element: <Checkout />
            }
        ]
    },
    {
        path: "/",
        element: <Template />,
        // memanggil middleware sebelum menjalankan path didalam sini 
        loader: login,
        children: [
            {
                path: "/login", 
                element: <Login />
            }
        ]
    }
    
]);