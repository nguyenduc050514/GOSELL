"use client";
import { useState, useEffect } from "react";
import ProductList from "./ProductList";

interface Rating {
   rate: number;
   count: number;
}

export interface Product {
   id: number;
   title: string;
   price: number;
   description: string;
   category: string;
   image: string;
   rating: Rating;
}

export default function NewProductsSection() {
   const [products, setProducts] = useState<Product[]>([]);
   const [loading, setLoading] = useState<boolean>(true);
   const [error, setError] = useState<string | null>(null);

   useEffect(() => {
      const fetchNewestProducts = async () => {
         try {
            const response = await fetch("https://fakestoreapi.com/products");
            if (!response.ok) {
               throw new Error("Không thể tải dữ liệu sản phẩm");
            }

            const data: Product[] = await response.json();

            const newestProducts = data.sort((a, b) => b.id - a.id).slice(0, 8);

            setProducts(newestProducts);
            setLoading(false);
         } catch (err) {
            setError(err instanceof Error ? err.message : "Đã có lỗi xảy ra");
            setLoading(false);
         }
      };

      fetchNewestProducts();
   }, []);

   // Loading state
   if (loading) {
      return (
         <section className="bg-white py-20">
            <div className="max-w-6xl mx-auto px-6 text-center">
               <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-96 mx-auto mb-12"></div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                     {Array.from({ length: 8 }).map((_, index) => (
                        <div
                           key={index}
                           className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
                        >
                           <div className="bg-gray-200 h-64 w-full"></div>
                           <div className="p-4">
                              <div className="h-5 bg-gray-200 rounded mb-2"></div>
                              <div className="h-4 bg-gray-200 rounded w-20"></div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </section>
      );
   }

   if (error) {
      return (
         <section className="bg-white py-20">
            <div className="max-w-6xl mx-auto px-6 text-center">
               <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-md mx-auto">
                  <p className="text-red-600 font-medium">
                     Lỗi tải sản phẩm mới: {error}
                  </p>
                  <button
                     onClick={() => window.location.reload()}
                     className="mt-4 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition font-medium"
                  >
                     Thử lại
                  </button>
               </div>
            </div>
         </section>
      );
   }

   return (
      <section className="bg-white py-20">
         <div className="max-w-6xl mx-auto px-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
               <span className="bg-green-100 text-green-700 text-sm font-semibold px-3 py-1 rounded-full">
                  MỚI
               </span>
               <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                  Sản phẩm mới nhất
               </h2>
            </div>
            <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
               Cập nhật liên tục những sản phẩm vừa ra mắt, thiết kế hiện đại,
               công nghệ mới, sẵn sàng giao hàng ngay hôm nay!
            </p>
            <ProductList products={products} />
            <div className="mt-12">
               <button
                  className="bg-linear-to-r from-orange-600 to-orange-600 text-white px-8 py-4 rounded-lg font-semibold hover:from-orange-700 hover:to-orange-700 transition shadow-lg"
                  onClick={() => console.log("Xem tất cả sản phẩm mới")}
               >
                  Xem tất cả sản phẩm mới →
               </button>
            </div>
         </div>
      </section>
   );
}
