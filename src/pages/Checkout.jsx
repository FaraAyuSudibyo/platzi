import { useContext, useEffect, useState } from "react"
import { CartContext } from "../context/CartContext"
import { Button, Card } from "flowbite-react";
import ModalCheckoutComp from "../components/ModalCheckoutComp";
import { useNavigate } from "react-router-dom";


export default function Checkout() {
    const { cart, totalProduct, appPrice, totalPrice , deleteAll, setOpenModal} = useContext(CartContext);

    const navigate = useNavigate();
    function handleOpenModal(item) {
        setOpenModal(true);
        navigate("/");
        deleteAll();
    }

    function handleCloseModal() {
        setOpenModal(false);
    }

    useEffect(() => {
        if (cart.length == 0) {
            navigate("/cart");
        }
    }, []); 

    return (
        <>
        <Card className="w-4xl block mx-auto my-15">
            <div className="mb-4 flex items-center justify-between">
                <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white">Checkout</h5>
            </div>
            <div className="flow-root">
                <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                    {
                        cart.map((item, index) => (
                            <li className="py-3 sm:py-4">
                                <div className="flex items-center space-x-4">
                                    <div className="shrink-0">
                                        <img
                                            alt="Neil image"
                                            height="50"
                                            src={item.image}
                                            width="50"
                                        />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                                        <p className="truncate text-sm text-gray-500 dark:text-gray-400"><b>x{item.qty}</b></p>
                                    </div>
                                    <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">${item.price}</div>
                                </div>
                            </li>
                        ))
                    }
                </ul>
            </div>
            <div className="flex items-center justify-between">
                <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white">Detail Pembayaran</h5>
            </div>
            <ul className="divide-gray-200 dark:divide-gray-700">
                <li>
                    <div className="flex items-center space-x-4">
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Total Harga Produk</p>
                        </div>
                        <div className="inline-flex items-center text-base font-semibold text-gray-500 dark:text-gray-400">${totalProduct()}</div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Biaya Aplikasi</p>
                        </div>
                        <div className="inline-flex items-center text-base font-semibold text-gray-500 dark:text-gray-400">${appPrice()}</div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-gray-500 dark:text-gray-400">Total Harga Bayar</p>
                        </div>
                        <div className="inline-flex items-center text-base font-semibold text-gray-500 dark:text-gray-400">${totalPrice()}</div>
                    </div>
                </li>
            </ul>

            <div className="flex justify-end">
                {cart.length > 0 && (
                    <Button color="green" onClick={handleOpenModal}>Selesaikan Pembayaran</Button>
                )}
            </div>
        </Card>
         <ModalCheckoutComp handleCloseModal={handleCloseModal} />
         </>

    )
}  