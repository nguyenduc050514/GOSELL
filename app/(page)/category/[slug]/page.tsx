// app/category/[slug]/page.tsx
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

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
}

export default async function CategoryPage({
   params,
}: {
   params: { slug: string };
}) {
   const { slug } = await params;
   const categoryName = decodeURIComponent(slug);
   let products: Product[] = [];
   try {
      const res = await fetch(
         `https://fakestoreapi.com/products/category/${categoryName}`,
         { next: { revalidate: 3600 } }
      );
      if (!res.ok) notFound();
      products = await res.json();
      if (!products || products.length === 0) notFound();
   } catch (error) {
      notFound();
   }

   const formatCategoryName = (category: string) => {
      return category
         .split(" ")
         .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
         .join(" ");
   };

   const VND_RATE = 23000;

   return (
      <div className="min-h-screen bg-gray-50">
         {/* Header */}
         <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
               <Link href="/" className="text-lg hover:text-gray-600">
                  ← Trang chủ
               </Link>
               <div className="flex gap-4">
                  <button className="text-lg">🔍</button>
                  <button className="text-lg">🛒</button>
               </div>
            </div>
         </header>

         <main className="max-w-7xl mx-auto px-4 py-6">
            {/* Breadcrumb & Title */}
            <div className="mb-6">
               <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <Link href="/" className="hover:text-orange-600">
                     Trang chủ
                  </Link>
                  <span>/</span>
                  <span className="text-gray-900 font-semibold">
                     {formatCategoryName(categoryName)}
                  </span>
               </div>
               <h1 className="text-2xl font-bold text-gray-900">
                  {formatCategoryName(categoryName)}
               </h1>
               <p className="text-gray-600 mt-1">{products.length} sản phẩm</p>
            </div>

            {/* Sort & Filter Bar */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
               <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-sm font-semibold text-gray-700">
                     Sắp xếp:
                  </span>
                  <button className="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg font-semibold">
                     Phổ biến
                  </button>
                  <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:border-orange-500 transition">
                     Mới nhất
                  </button>
                  <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:border-orange-500 transition">
                     Giá: Thấp → Cao
                  </button>
                  <button className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:border-orange-500 transition">
                     Giá: Cao → Thấp
                  </button>
               </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
               {products.map((product) => {
                  const discount = Math.floor(Math.random() * 40) + 10;
                  const originalPrice = Math.round(
                     (product.price * 100) / (100 - discount)
                  );

                  return (
                     <Link
                        key={product.id}
                        href={`/product/${product.id}`}
                        className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group"
                     >
                        {/* Image */}
                        <div className="relative w-full aspect-square bg-white p-4">
                           <Image
                              src={product.image}
                              alt={product.title}
                              fill
                              className="object-contain group-hover:scale-105 transition-transform"
                           />
                           <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-0.5 rounded text-xs font-bold">
                              -{discount}%
                           </div>
                        </div>

                        {/* Info */}
                        <div className="p-3">
                           <h3 className="text-sm font-medium text-gray-900 line-clamp-2 mb-2 h-10">
                              {product.title}
                           </h3>

                           {/* Price */}
                           <div className="space-y-1">
                              <span className="text-red-600 font-bold text-base block">
                                 {(product.price * VND_RATE).toLocaleString(
                                    "vi-VN"
                                 )}
                                 ₫
                              </span>
                              <span className="text-gray-400 text-xs line-through block">
                                 {(originalPrice * VND_RATE).toLocaleString(
                                    "vi-VN"
                                 )}
                                 ₫
                              </span>
                           </div>

                           {/* Rating */}
                           <div className="flex items-center gap-1 mt-2 text-xs text-gray-600">
                              <span className="text-yellow-500">★</span>
                              <span>{product.rating.rate}</span>
                              <span className="text-gray-400">
                                 ({product.rating.count})
                              </span>
                           </div>

                           {/* Sold Count */}
                           <div className="text-xs text-gray-500 mt-1">
                              Đã bán {Math.floor(Math.random() * 500) + 100}
                           </div>
                        </div>
                     </Link>
                  );
               })}
            </div>
         </main>
      </div>
   );
}
