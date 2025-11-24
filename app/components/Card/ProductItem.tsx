import Link from "next/link";
import { type Product } from "../sections/FeatureSection";

type ProductProps = {
   product: Product;
};

const ProductItem = ({ product }: ProductProps) => {
   return (
      <Link
         href={`/product/${product.id}`}
         className="p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1 bg-white group"
      >
         <div className="mb-4 relative overflow-hidden rounded-lg bg-gray-50 h-48 flex items-center justify-center">
            <img
               src={product.image}
               alt={product.title}
               className="max-h-full max-w-full object-contain p-4 group-hover:scale-110 transition-transform duration-300"
            />
         </div>
         <div className="inline-block bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            {product.category}
         </div>
         <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2 min-h-14">
            {product.title}
         </h3>
         <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
            {product.description}
         </p>
         <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center gap-1">
               <span className="text-yellow-500">⭐</span>
               <span className="text-sm font-semibold text-gray-700">
                  {product.rating.rate.toFixed(1)}
               </span>
               <span className="text-xs text-gray-500">
                  ({product.rating.count})
               </span>
            </div>
            <div className="text-lg font-bold text-orange-600">
               ${product.price.toFixed(2)}
            </div>
         </div>
         <button
            className="mt-4 w-full bg-orange-600 text-white py-2 rounded-lg font-semibold hover:bg-orange-700 transition"
            onClick={() => console.log("Xem chi tiết sản phẩm:", product.id)}
         >
            Xem chi tiết
         </button>
      </Link>
   );
};
export default ProductItem;
