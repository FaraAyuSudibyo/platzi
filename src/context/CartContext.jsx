import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
    const [cart, setCart] = useState([]);
    const [openModal, setOpenModal] = useState(false);


    function updateCart(item, qty) {
        // cek jika di cart sudah ada produk tsb, jng ditambahkan tp udate qty nya aja 
        let product = cart.find((data) => data.id == item.id)
        if (product) {
            setCart((prev) => {
                // loop nilai cart sebelumnya, untuk mencari produk yang dimaksud
                return prev.map((data) => {
                    if (data.id == item.id) {
                        // update bagian qty dari data ditambahkan 1 
                        return { ...data, qty: data.qty + 1 }
                    }
                });
            })
        } else {
            // jika produk yg akan dimasukan ke keranjang belum ada di state cart, bikin baru 
            let newProduct = {
                id: item.id,
                title: item.title,
                image: item.images[0],
                price: item.price,
                qty: qty
            }
            setCart([...cart, newProduct]);
        }
    }
    

    function updateQtyProduct(id, type) {
        setCart((prev) => {
            return prev.map((item) => {
                // cari yang id itemnya sesuai yg mau di update
                if (item.id == id) {
                    if (type == "+") {
                        return { ...item, qty: item.qty+1 }
                    } else {
                        // jika pengurangan, pastikan 1 gabisa dikurangin lagi 
                        if (item.qty > 1) {
                            return { ...item, qty: item.qty-1 }
                        } 
                    }
                } 
                return item;
                
            })
        })
    }

    function deleteProduct(id) {
        setCart((prev) => {
            // filter data cart, selain yg mau dihapus 
            return prev.filter((item) => item.id != id);
        })
    }

    function deleteAll() {
        setCart([]);
    }

    // REDUCE = NGITUNG TOTAL BARANG YG ADA DI CART BERAPA 
   function totalProduct() {
    return cart.reduce((total, item) => {
        return total + item.price + item.qty;
    }, 0);
   }        

   function appPrice() {
    return totalProduct() * 0.11;
   }

   function totalPrice() {
    return totalProduct() + appPrice();
   }
    // debugging 
    //  console.log(cart);

    return (
        <CartContext.Provider value={{ cart, updateCart, updateQtyProduct, deleteProduct, deleteAll, totalProduct, appPrice, totalPrice, openModal, setOpenModal }}>
            {children}
        </CartContext.Provider>
    )
}