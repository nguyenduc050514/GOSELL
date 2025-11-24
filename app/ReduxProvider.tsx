"use client";
import { Provider } from "react-redux";
import { useEffect, useRef } from "react";
import store from "./store";
import { initCart } from "./store/actions/cartActions";
export default function ReduxProvider({
   children,
}: {
   children: React.ReactNode;
}) {
   const initialized = useRef(false);
   useEffect(() => {
      if (!initialized.current && typeof window !== "undefined") {
         initialized.current = true;
         const savedCart = localStorage.getItem("cart");
         if (savedCart) {
            try {
               const cartItems = JSON.parse(savedCart);
               store.dispatch(initCart(cartItems));
            } catch (error) {
               console.error("Error loading cart from localStorage:", error);
            }
         }
      }
   }, []);

   return <Provider store={store}>{children}</Provider>;
}
