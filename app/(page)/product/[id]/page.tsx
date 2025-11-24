"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../hooks/useAppDispatch";
import { addToCart } from "../../../store/actions/cartActions";
import { Product } from "../../../store/types";

export default function ProductDetailPage() {
   const params = useParams();
   const id = params?.id as string;
   const productId = Number(id);

   const [product, setProduct] = useState<Product | null>(null);
   const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
   const [quantity, setQuantity] = useState(1);
   const [loading, setLoading] = useState(true);

   const dispatch = useAppDispatch();
   const cartItems = useAppSelector((state: any) => state.cart.items);

   const VND_RATE = 25400;
   const discount = 25;
   const soldCount = Math.floor(Math.random() * 900) + 100;
   const inStock = Math.floor(Math.random() * 80) + 20;

   const cartCount = cartItems.reduce(
      (sum: any, item: any) => sum + item.quantity,
      0
   );

   useEffect(() => {
      const fetchProduct = async () => {
         try {
            const res = await fetch(
               `https://fakestoreapi.com/products/${productId}`
            );
            const data = await res.json();
            setProduct(data);

            const relatedRes = await fetch(
               `https://fakestoreapi.com/products/category/${data.category}`
            );
            const allProducts = await relatedRes.json();
            setRelatedProducts(
               allProducts
                  .filter((p: Product) => p.id !== productId)
                  .slice(0, 4)
            );
         } catch (error) {
            console.error("Error:", error);
         } finally {
            setLoading(false);
         }
      };

      if (productId) fetchProduct();
   }, [productId]);

   const changeQuantity = (delta: number) => {
      setQuantity((prev) => {
         const newQty = prev + delta;
         return newQty >= 1 && newQty <= 99 ? newQty : prev;
      });
   };

   const handleAddToCart = (buyNow = false) => {
      if (!product) return;
      const cartItem = {
         ...product,
         quantity,
      };
      dispatch(addToCart(cartItem));
      if (buyNow) {
         window.location.href = "/cart";
      } else {
         alert("Đã thêm vào giỏ hàng!");
      }
   };

   if (loading || !product) {
      return (
         <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
         </div>
      );
   }

   const originalPrice = Math.round((product.price * 100) / (100 - discount));

   return (
      <div className="min-h-screen bg-gray-50">
         {/* Header */}
         <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
            <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
               <Link href="/" className="text-xl hover:text-gray-600">
                  Trang chủ
               </Link>
               <Link href="/cart" className="relative">
                  <span className="text-2xl">Giỏ hàng</span>
                  {cartCount > 0 && (
                     <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {cartCount}
                     </span>
                  )}
               </Link>
            </div>
         </header>

         <main className="max-w-6xl mx-auto px-4 py-6">
            {/* Product Section */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
               {/* Images */}
               <div className="space-y-3">
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                     <Image
                        src={product.image}
                        alt={product.title}
                        width={500}
                        height={500}
                        className="w-full h-auto object-contain"
                        priority
                     />
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                     {[...Array(5)].map((_, i) => (
                        <div
                           key={i}
                           className="bg-white rounded-lg p-2 border hover:border-gray-500 transition cursor-pointer"
                        >
                           <Image
                              src={product.image}
                              alt={`View ${i + 1}`}
                              width={80}
                              height={80}
                              className="w-full h-16 object-contain"
                           />
                        </div>
                     ))}
                  </div>
               </div>

               {/* Info */}
               <div className="space-y-4">
                  <div>
                     <h1 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                        {product.title}
                     </h1>
                     <div className="flex items-center gap-3 text-sm">
                        <span className="text-yellow-500">
                           ★ {product.rating.rate}
                        </span>
                        <span className="text-gray-500">
                           ({product.rating.count} đánh giá)
                        </span>
                        <span className="text-green-600">
                           Đã bán {soldCount.toLocaleString("vi-VN")}
                        </span>
                     </div>
                  </div>

                  {/* Price */}
                  <div className="bg-gradient-to-r from-orange-500 to-red-500 p-4 rounded-xl text-white">
                     <div className="flex items-center gap-2">
                        <span className="bg-white text-red-600 px-2 py-1 rounded-full font-bold text-sm">
                           -{discount}%
                        </span>
                        <span className="text-2xl font-bold">
                           {(product.price * VND_RATE).toLocaleString("vi-VN")}₫
                        </span>
                     </div>
                     <div className="flex items-center gap-2 mt-1 text-sm opacity-90">
                        <span className="line-through">
                           {(originalPrice * VND_RATE).toLocaleString("vi-VN")}₫
                        </span>
                        <span className="bg-yellow-300 text-black px-2 py-1 rounded-full text-xs font-semibold">
                           Tiết kiệm{" "}
                           {(
                              (originalPrice - product.price) *
                              VND_RATE
                           ).toLocaleString("vi-VN")}
                           ₫
                        </span>
                     </div>
                  </div>

                  {/* Benefits */}
                  <div className="bg-gray-100 rounded-xl p-4 space-y-2 text-sm">
                     <div className="flex items-center gap-2">
                        <span>🚚</span> Miễn phí vận chuyển toàn quốc
                     </div>
                     <div className="flex items-center gap-2">
                        <span>💳</span> Trả góp 0% lãi suất
                     </div>
                     <div className="flex items-center gap-2">
                        <span>🔄</span> Đổi trả trong 7 ngày
                     </div>
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-4 text-sm">
                     <span className="font-semibold">Số lượng:</span>
                     <div className="flex items-center border rounded-lg">
                        <button
                           onClick={() => changeQuantity(-1)}
                           className="px-3 py-1 hover:bg-gray-100"
                        >
                           -
                        </button>
                        <span className="px-4 py-1 font-semibold min-w-[40px] text-center">
                           {quantity}
                        </span>
                        <button
                           onClick={() => changeQuantity(1)}
                           className="px-3 py-1 hover:bg-gray-100"
                        >
                           +
                        </button>
                     </div>
                     <span className="text-red-600 font-semibold">
                        Còn {inStock} sp
                     </span>
                  </div>

                  {/* Buttons */}
                  <div className="grid grid-cols-2 gap-3 pt-4">
                     <button
                        onClick={() => handleAddToCart(true)}
                        className="bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-3 rounded-xl hover:scale-105 transition"
                     >
                        MUA NGAY
                     </button>
                     <button
                        onClick={() => handleAddToCart(false)}
                        className="bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition"
                     >
                        Thêm vào giỏ hàng
                     </button>
                  </div>
               </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
               <h2 className="text-lg font-bold mb-3">Chi tiết sản phẩm</h2>
               <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  {product.description}
               </p>
               <div className="bg-gray-50 rounded-lg p-4">
                  <p className="font-semibold text-sm mb-2">
                     Thông tin bổ sung:
                  </p>
                  <ul className="space-y-1 text-sm text-gray-600">
                     <li>• Chất liệu cao cấp, bền bỉ</li>
                     <li>• Bảo hành chính hãng 12 tháng</li>
                     <li>• Giao hàng nhanh 2h nội thành</li>
                     <li>• Đổi size miễn phí</li>
                  </ul>
               </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
               <div>
                  <h2 className="text-xl font-bold text-center mb-6">
                     Sản phẩm tương tự
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                     {relatedProducts.map((item) => {
                        const itemDiscount =
                           Math.floor(Math.random() * 40) + 10;
                        const itemOriginal = Math.round(
                           (item.price * 100) / (100 - itemDiscount)
                        );

                        return (
                           <Link
                              key={item.id}
                              href={`/product/${item.id}`}
                              className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition"
                           >
                              <div className="relative w-full h-40 bg-white p-3">
                                 <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-contain"
                                 />
                                 <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-0.5 rounded text-xs font-bold">
                                    -{itemDiscount}%
                                 </div>
                              </div>
                              <div className="p-3">
                                 <p className="font-semibold text-sm line-clamp-2 mb-1">
                                    {item.title}
                                 </p>
                                 <div className="flex items-center gap-2">
                                    <p className="text-red-600 font-bold">
                                       {(item.price * VND_RATE).toLocaleString(
                                          "vi-VN"
                                       )}
                                       ₫
                                    </p>
                                    <p className="text-gray-400 text-xs line-through">
                                       {(
                                          itemOriginal * VND_RATE
                                       ).toLocaleString("vi-VN")}
                                       ₫
                                    </p>
                                 </div>
                                 <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                                    <span className="text-yellow-500">★</span>
                                    <span>{item.rating.rate}</span>
                                    <span>({item.rating.count})</span>
                                 </div>
                              </div>
                           </Link>
                        );
                     })}
                  </div>
               </div>
            )}
         </main>
      </div>
   );
}
