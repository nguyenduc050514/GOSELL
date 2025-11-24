"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface Rating {
   rate: number;
   count: number;
}

interface Product {
   id: number;
   title: string;
   price: number;
   description: string;
   category: string;
   image: string;
   rating: Rating;
   originalPrice?: number;
   discountPercent?: number;
}

export default function FlashSaleSection() {
   const [products, setProducts] = useState<Product[]>([]);
   const [loading, setLoading] = useState<boolean>(true);
   const [timeLeft, setTimeLeft] = useState({
      hours: 23,
      minutes: 59,
      seconds: 59,
   });

   // Countdown 24h - tự reset
   useEffect(() => {
      const timer = setInterval(() => {
         setTimeLeft((prev) => {
            if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
            if (prev.minutes > 0)
               return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
            if (prev.hours > 0)
               return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
            return { hours: 23, minutes: 59, seconds: 59 };
         });
      }, 1000);
      return () => clearInterval(timer);
   }, []);

   useEffect(() => {
      const fetchSaleProducts = async () => {
         try {
            const response = await fetch("https://fakestoreapi.com/products");
            if (!response.ok) throw new Error("Lỗi mạng!");
            const data: Product[] = await response.json();

            const saleProducts = data
               .map((p) => {
                  const discount = Math.floor(Math.random() * 50) + 20;
                  const originalPrice =
                     Math.round(p.price * (100 / (100 - discount)) * 100) / 100;
                  return { ...p, originalPrice, discountPercent: discount };
               })
               .sort(
                  (a, b) => (b.discountPercent || 0) - (a.discountPercent || 0)
               )
               .slice(0, 8);

            setProducts(saleProducts);
            setLoading(false);
         } catch (err) {
            setLoading(false);
         }
      };

      fetchSaleProducts();
   }, []);
   if (loading) {
      return (
         <section className="bg-linear-to-br from-orange-500 via-red-600 to-pink-600 py-16">
            <div className="max-w-7xl mx-auto px-4">
               <div className="text-center mb-10">
                  <div className="h-12 bg-white/20 rounded-full w-80 mx-auto animate-pulse"></div>
               </div>
               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
                  {[...Array(8)].map((_, i) => (
                     <div
                        key={i}
                        className="bg-white/10 rounded-3xl p-4 animate-pulse"
                     >
                        <div className="bg-white/20 rounded-2xl w-full h-48 mb-3"></div>
                        <div className="h-5 bg-white/30 rounded-full w-32"></div>
                     </div>
                  ))}
               </div>
            </div>
         </section>
      );
   }

   return (
      <section className="bg-linear-to-br from-orange-500 via-red-600 to-pink-600 py-16 -mx-4 px-4 overflow-hidden">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
               <div className="inline-flex items-center gap-4 bg-black/40 backdrop-blur-xl rounded-full px-8 py-4 mb-5 shadow-2xl">
                  <span className="text-yellow-400 text-3xl animate-pulse">
                     Lightning
                  </span>
                  <span className="text-white font-black text-3xl tracking-wider">
                     FLASH SALE 24H
                  </span>
                  <span className="text-yellow-400 text-3xl animate-pulse">
                     Lightning
                  </span>
               </div>
               <p className="text-6xl md:text-8xl font-extrabold text-white drop-shadow-2xl">
                  GIẢM SẬP SÀN
               </p>
               <p className="text-yellow-300 text-2xl font-bold mt-4">
                  Còn lại:
               </p>

               <div className="flex justify-center gap-4 mt-6">
                  {Object.entries(timeLeft).map(([unit, value]) => (
                     <div
                        key={unit}
                        className="bg-black/70 backdrop-blur-2xl rounded-3xl px-6 py-5 border-4 border-yellow-400 shadow-2xl transform hover:scale-110 transition"
                     >
                        <div className="text-5xl md:text-6xl font-bold text-yellow-400">
                           {value.toString().padStart(2, "0")}
                        </div>
                        <div className="text-sm text-white font-bold uppercase mt-1">
                           {unit === "hours"
                              ? "GIỜ"
                              : unit === "minutes"
                              ? "PHÚT"
                              : "GIÂY"}
                        </div>
                     </div>
                  ))}
               </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-7">
               {products.map((product) => (
                  <Link
                     key={product.id}
                     href={`/product/${product.id}`}
                     className="group block transform hover:-translate-y-3 transition-all duration-300"
                  >
                     <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500">
                        <div className="absolute top-3 left-3 z-30">
                           <span className="bg-gradient-to-r from-red-600 to-orange-600 text-white px-4 py-2 rounded-full font-black text-medium border-4 border-white animate-pulse">
                              -{product.discountPercent}%
                           </span>
                        </div>
                        <div className="bg-gray-50 p-4">
                           <Image
                              src={product.image}
                              alt={product.title}
                              width={300}
                              height={300}
                              className="w-full h-56 object-contain transition-transform duration-700 group-hover:scale-125"
                           />
                        </div>

                        {/* Info */}
                        <div className="p-4 space-y-2">
                           <h3 className="font-bold text-gray-800 line-clamp-2 text-sm leading-tight">
                              {product.title}
                           </h3>

                           <div className="flex items-end justify-between">
                              <div>
                                 <p className="text-2xl font-black text-red-600">
                                    {(product.price * 23000).toLocaleString(
                                       "vi-VN"
                                    )}
                                    ₫
                                 </p>
                                 <p className="text-xs text-gray-500 line-through">
                                    {(
                                       product.originalPrice! * 23000
                                    ).toLocaleString("vi-VN")}
                                    ₫
                                 </p>
                              </div>
                              <div className="bg-linear-to-r from-red-600 to-orange-600 text-white font-black text-sm px-5 py-3 rounded-full shadow-xl transform hover:scale-110 transition active:scale-95">
                                 CHỐT
                              </div>
                           </div>
                        </div>
                     </div>
                  </Link>
               ))}
            </div>

            {/* Nút xem thêm */}
            <div className="text-center mt-16">
               <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-black text-2xl px-16 py-6 rounded-full shadow-3xl transform hover:scale-110 transition-all duration-300 animate-pulse">
                  XEM THÊM 999+ DEAL KHÁC
               </button>
            </div>
         </div>
      </section>
   );
}
