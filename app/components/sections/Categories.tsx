"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface Category {
   name: string;
   image: string;
}

const Categories = () => {
   const [categories, setCategories] = useState<Category[]>([]);
   const [loading, setLoading] = useState(true);
   useEffect(() => {
      const fetchCategories = async () => {
         try {
            const res = await fetch(
               "https://fakestoreapi.com/products/categories"
            );
            const categoryNames = await res.json();
            const categoriesWithImages = await Promise.all(
               categoryNames.map(async (name: string) => {
                  const productRes = await fetch(
                     `https://fakestoreapi.com/products/category/${name}?limit=1`
                  );
                  const products = await productRes.json();
                  return {
                     name,
                     image: products[0]?.image || "/placeholder.png",
                  };
               })
            );

            setCategories(categoriesWithImages);
         } catch (error) {
            console.error("Error fetching categories:", error);
         } finally {
            setLoading(false);
         }
      };
      fetchCategories();
   }, []);

   const scroll = (direction: "left" | "right") => {
      const container = document.getElementById("categories-container");
      if (container) {
         const scrollAmount = 280;
         container.scrollBy({
            left: direction === "left" ? -scrollAmount : scrollAmount,
            behavior: "smooth",
         });
      }
   };

   const formatCategoryName = (category: string) => {
      return category
         .split(" ")
         .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
         .join(" ");
   };

   if (loading) {
      return (
         <div className="max-w-7xl mx-auto px-4 py-6">
            <div className="flex gap-4">
               {[...Array(4)].map((_, i) => (
                  <div
                     key={i}
                     className="shrink-0 w-64 h-32 bg-gray-200 rounded-lg animate-pulse"
                  />
               ))}
            </div>
         </div>
      );
   }

   return (
      <div className="max-w-7xl mx-auto px-4 py-6">
         <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Danh mục</h2>
            <div className="flex gap-2">
               <button
                  onClick={() => scroll("left")}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-300 hover:bg-gray-50 transition shadow-sm"
                  aria-label="Previous"
               >
                  ‹
               </button>
               <button
                  onClick={() => scroll("right")}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-300 hover:bg-gray-50 transition shadow-sm"
                  aria-label="Next"
               >
                  ›
               </button>
            </div>
         </div>

         <div className="relative -mx-4 px-4">
            <div
               id="categories-container"
               className="flex gap-4 overflow-x-auto scrollbar-hide"
               style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
               {categories.map((category) => (
                  <Link
                     key={category.name}
                     href={`/category/${category.name}`}
                     className="shrink-0 group"
                  >
                     <div className="w-64 bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4 p-4">
                           <div className="relative w-20 h-20 shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                              <Image
                                 src={category.image}
                                 alt={category.name}
                                 fill
                                 className="object-contain p-2 group-hover:scale-110 transition-transform"
                              />
                           </div>
                           <div className="flex-1">
                              <h3 className="font-semibold text-gray-900 text-sm mb-1">
                                 {formatCategoryName(category.name)}
                              </h3>
                              <p className="text-xs text-gray-500">
                                 Xem tất cả →
                              </p>
                           </div>
                        </div>
                     </div>
                  </Link>
               ))}
            </div>
         </div>

         <style jsx>{`
            #categories-container::-webkit-scrollbar {
               display: none;
            }
         `}</style>
      </div>
   );
};

export default Categories;
