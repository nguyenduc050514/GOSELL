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

export default function FeatureSection() {
   const [products, setProducts] = useState<Product[]>([]);
   const [loading, setLoading] = useState<boolean>(true);
   const [error, setError] = useState<string | null>(null);
   useEffect(() => {
      const fetchProducts = async () => {
         try {
            const response = await fetch(
               "https://fakestoreapi.com/products?limit=8"
            );
            if (!response.ok) {
               throw new Error("Failed to fetch products");
            }
            const data: Product[] = await response.json();
            setProducts(data);
            setLoading(false);
         } catch (err) {
            setError(err instanceof Error ? err.message : "An error occurred");
            setLoading(false);
         }
      };
      fetchProducts();
   }, []);
   if (loading) {
      return (
         <section className="bg-white py-20">
            <div className="max-w-6xl mx-auto px-6 text-center">
               <div className="animate-pulse">
                  <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-4"></div>
                  <div className="h-4 bg-gray-200 rounded w-96 mx-auto mb-12"></div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                     {Array.from({ length: 4 }).map((_, index) => (
                        <div
                           key={index}
                           className="p-8 rounded-2xl border border-gray-200"
                        >
                           <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
                           <div className="h-4 bg-gray-200 rounded mb-2"></div>
                           <div className="h-3 bg-gray-200 rounded"></div>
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
               <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <p className="text-red-600">❌ Lỗi tải dữ liệu: {error}</p>
                  <button
                     onClick={() => window.location.reload()}
                     className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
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
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
               Sản phẩm nổi bật
            </h2>
            <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
               Khám phá những sản phẩm chất lượng cao với giá cả hợp lý, được
               khách hàng tin dùng và đánh giá cao nhất.
            </p>
            <ProductList products={products} />
            <div className="mt-12">
               <button
                  className="bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-900 transition"
                  onClick={() => console.log("Xem tất cả sản phẩm")}
               >
                  Xem tất cả sản phẩm →
               </button>
            </div>
         </div>
      </section>
   );
}
