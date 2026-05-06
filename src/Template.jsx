import { Outlet } from "react-router-dom";
import NavbarComp from "./components/NavbarComp";
import AuthProvider from "./context/AuthContext";
import CartProvider from "./context/CartContext";

export default function Template() {
    return (
        <>
            <AuthProvider>
                <CartProvider>
                    <NavbarComp/>
                    {/* menyediakan tempat dinamis yg akan berubah == @yield */}
                    <Outlet/>
                </CartProvider>
            </AuthProvider>
        </>
    )
}