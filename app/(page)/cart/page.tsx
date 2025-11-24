// src/app/cart/page.tsx
"use client";
import { useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/useAppDispatch";
import {
   initCart,
   removeFromCart,
   incrementQuantity,
   decrementQuantity,
   clearCart,
} from "../../store/actions/cartActions";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
const VND_RATE = 25400;
export default function PageCart() {
   const dispatch = useAppDispatch();
   const router = useRouter();
   const { items } = useAppSelector((state) => state.cart);
   useEffect(() => {
      if (typeof window !== "undefined") {
         try {
            const savedCart = localStorage.getItem("cart");
            if (savedCart) {
               const parsed = JSON.parse(savedCart);
               if (Array.isArray(parsed) && parsed.length > 0) {
                  dispatch(initCart(parsed));
               }
            }
         } catch (error) {
            console.error("Failed to load cart:", error);
         }
      }
   }, [dispatch]);

   const totalUSD = useMemo(() => {
      return items.reduce(
         (sum: any, item: any) => sum + item.price * item.quantity,
         0
      );
   }, [items]);

   const discountUSD = useMemo(() => totalUSD * 0.1, [totalUSD]);
   const finalTotalUSD = useMemo(
      () => totalUSD - discountUSD,
      [totalUSD, discountUSD]
   );

   const handleRemoveItem = (id: number) => {
      if (confirm("Bạn có chắc muốn xóa sản phẩm này?")) {
         dispatch(removeFromCart(id));
      }
   };

   const handleClearCart = () => {
      if (confirm("Bạn có chắc muốn xóa toàn bộ giỏ hàng?")) {
         dispatch(clearCart());
      }
   };

   const handleCheckout = () => {
      if (typeof window !== "undefined") {
         const token =
            localStorage.getItem("authToken") ||
            sessionStorage.getItem("authToken");

         if (!token) {
            if (
               confirm(
                  "Bạn cần đăng nhập để tiếp tục. Chuyển đến trang đăng nhập?"
               )
            ) {
               router.push("/account/login");
            }
            return;
         }
      }
      router.push("/checkout");
   };

   return (
      <div className="min-h-screen bg-gray-50">
         <main className="max-w-7xl mx-auto px-4 py-6">
            {items.length === 0 ? (
               <div className="bg-white rounded-xl p-12 text-center shadow-sm">
                  <div className="text-6xl mb-4">🛒</div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                     Giỏ hàng trống
                  </h2>
                  <p className="text-gray-600 mb-6">
                     Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm
                  </p>
                  <Link
                     href="/"
                     className="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-orange-600 transition"
                  >
                     Khám phá sản phẩm
                  </Link>
               </div>
            ) : (
               <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-4">
                     <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">
                           Sản phẩm ({items.length})
                        </h2>
                        <button
                           onClick={handleClearCart}
                           className="text-sm text-red-600 hover:text-red-700 font-semibold"
                        >
                           Xóa tất cả
                        </button>
                     </div>

                     {items.map((item: any) => (
                        <div
                           key={item.id}
                           className="bg-white rounded-lg p-4 shadow-sm border border-gray-200"
                        >
                           <div className="flex gap-4">
                              <Link
                                 href={`/product/${item.id}`}
                                 className="flex-shrink-0"
                              >
                                 <div className="relative w-24 h-24 bg-gray-50 rounded-lg overflow-hidden">
                                    <Image
                                       src={item.image}
                                       alt={item.title}
                                       fill
                                       className="object-contain p-2"
                                    />
                                 </div>
                              </Link>

                              <div className="flex-1 min-w-0">
                                 <Link href={`/product/${item.id}`}>
                                    <h3 className="font-semibold text-gray-900 line-clamp-2 hover:text-orange-600 transition">
                                       {item.title}
                                    </h3>
                                 </Link>
                                 <p className="text-sm text-gray-500 mt-1">
                                    {item.category}
                                 </p>

                                 <div className="flex items-center justify-between mt-3">
                                    <div>
                                       <p className="text-red-600 font-bold text-lg">
                                          {(
                                             item.price * VND_RATE
                                          ).toLocaleString("vi-VN")}
                                          ₫
                                       </p>
                                    </div>

                                    <div className="flex items-center gap-3">
                                       <div className="flex items-center border rounded-lg">
                                          <button
                                             onClick={() =>
                                                dispatch(
                                                   decrementQuantity(item.id)
                                                )
                                             }
                                             className="px-3 py-1 hover:bg-gray-100 transition"
                                          >
                                             -
                                          </button>
                                          <span className="px-4 py-1 font-semibold min-w-[40px] text-center">
                                             {item.quantity}
                                          </span>
                                          <button
                                             onClick={() =>
                                                dispatch(
                                                   incrementQuantity(item.id)
                                                )
                                             }
                                             className="px-3 py-1 hover:bg-gray-100 transition"
                                          >
                                             +
                                          </button>
                                       </div>

                                       <button
                                          onClick={() =>
                                             handleRemoveItem(item.id)
                                          }
                                          className="text-red-600 hover:text-red-700 transition"
                                          title="Xóa"
                                       >
                                          🗑️
                                       </button>
                                    </div>
                                 </div>

                                 <div className="mt-2 text-sm text-gray-600">
                                    Tổng:{" "}
                                    <span className="font-bold text-gray-900">
                                       {(
                                          item.price *
                                          item.quantity *
                                          VND_RATE
                                       ).toLocaleString("vi-VN")}
                                       ₫
                                    </span>
                                 </div>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>

                  <div className="lg:col-span-1">
                     <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 sticky top-20">
                        <h2 className="text-lg font-bold mb-4">
                           Thông tin đơn hàng
                        </h2>

                        <div className="space-y-3 mb-4">
                           <div className="flex justify-between text-sm">
                              <span className="text-gray-600">
                                 Tạm tính ({items.length} sản phẩm)
                              </span>
                              <span className="font-semibold">
                                 {(totalUSD * VND_RATE).toLocaleString("vi-VN")}
                                 ₫
                              </span>
                           </div>
                           <div className="flex justify-between text-sm">
                              <span className="text-gray-600">Giảm giá</span>
                              <span className="text-green-600 font-semibold">
                                 -
                                 {(discountUSD * VND_RATE).toLocaleString(
                                    "vi-VN"
                                 )}
                                 ₫
                              </span>
                           </div>
                           <div className="flex justify-between text-sm">
                              <span className="text-gray-600">
                                 Phí vận chuyển
                              </span>
                              <span className="text-green-600 font-semibold">
                                 Miễn phí
                              </span>
                           </div>
                        </div>

                        <div className="border-t pt-4 mb-4">
                           <div className="flex justify-between items-center">
                              <span className="font-bold text-lg">
                                 Tổng cộng
                              </span>
                              <span className="text-red-600 font-bold text-2xl">
                                 {(finalTotalUSD * VND_RATE).toLocaleString(
                                    "vi-VN"
                                 )}
                                 ₫
                              </span>
                           </div>
                        </div>

                        <button
                           onClick={handleCheckout}
                           className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-3 rounded-lg hover:scale-105 transition shadow-lg"
                        >
                           THANH TOÁN
                        </button>

                        <div className="mt-4 space-y-2 text-xs text-gray-600">
                           <div className="flex items-center gap-2">
                              <span>✅</span> Miễn phí vận chuyển toàn quốc
                           </div>
                           <div className="flex items-center gap-2">
                              <span>✅</span> Đổi trả trong 7 ngày
                           </div>
                           <div className="flex items-center gap-2">
                              <span>✅</span> Thanh toán an toàn & bảo mật
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            )}
         </main>
      </div>
   );
}
