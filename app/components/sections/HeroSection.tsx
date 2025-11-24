export default function HeroSection() {
   return (
      <section className="bg-linear-to-r from-orange-500 to-red-600 text-white py-16 w-full">
         <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="text-center md:text-left md:w-1/2">
               <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                  Mua sắm thông minh <br />
                  <span className="text-yellow-300">Giá tốt mỗi ngày</span>
               </h1>
               <p className="text-gray-100 mb-8 max-w-md mx-auto md:mx-0">
                  Hàng ngàn sản phẩm chất lượng, giá cả cạnh tranh. Giao hàng
                  nhanh chóng, đổi trả dễ dàng — Trải nghiệm mua sắm tuyệt vời.
               </p>

               <div className="flex justify-center md:justify-start gap-4">
                  <a
                     href="/products"
                     className="bg-yellow-400 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition"
                  >
                     Mua sắm ngay
                  </a>
                  <a
                     href="/deals"
                     className="border border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition"
                  >
                     Khuyến mãi hot
                  </a>
               </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
               <div className="relative">
                  <div className="w-72 h-72 bg-white/10 rounded-full blur-2xl absolute -z-10"></div>
                  <img
                     src="https://cdn-icons-png.flaticon.com/512/2331/2331966.png"
                     alt="Shopping Illustration"
                     className="w-72 h-72 object-contain animate-bounce-slow"
                  />
               </div>
            </div>
         </div>
      </section>
   );
}
