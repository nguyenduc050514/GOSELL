export default function Footer() {
   return (
      <footer className="bg-gray-900 text-gray-300 mt-10">
         <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
            <div>
               <h2 className="text-2xl font-bold text-white mb-3">MyApp</h2>
               <p className="text-sm leading-relaxed">
                  MyApp là nền tảng giúp bạn quản lý, chia sẻ và phát triển dự
                  án một cách nhanh chóng và dễ dàng.
               </p>
            </div>
            <div>
               <h3 className="text-lg font-semibold text-white mb-3">
                  Liên kết nhanh
               </h3>
               <ul className="space-y-2">
                  <li>
                     <a href="/" className="hover:text-blue-400 transition">
                        Trang chủ
                     </a>
                  </li>
                  <li>
                     <a
                        href="/about"
                        className="hover:text-blue-400 transition"
                     >
                        Giới thiệu
                     </a>
                  </li>
                  <li>
                     <a
                        href="/services"
                        className="hover:text-blue-400 transition"
                     >
                        Dịch vụ
                     </a>
                  </li>
                  <li>
                     <a
                        href="/contact"
                        className="hover:text-blue-400 transition"
                     >
                        Liên hệ
                     </a>
                  </li>
               </ul>
            </div>
            <div>
               <h3 className="text-lg font-semibold text-white mb-3">Hỗ trợ</h3>
               <ul className="space-y-2">
                  <li>
                     <a href="/faq" className="hover:text-blue-400 transition">
                        Câu hỏi thường gặp
                     </a>
                  </li>
                  <li>
                     <a
                        href="/policy"
                        className="hover:text-blue-400 transition"
                     >
                        Chính sách bảo mật
                     </a>
                  </li>
                  <li>
                     <a
                        href="/terms"
                        className="hover:text-blue-400 transition"
                     >
                        Điều khoản sử dụng
                     </a>
                  </li>
               </ul>
            </div>
            <div>
               <h3 className="text-lg font-semibold text-white mb-3">
                  Liên hệ
               </h3>
               <ul className="space-y-2 text-sm">
                  <li>Email: support@myapp.vn</li>
                  <li>Hotline: 0123 456 789</li>
                  <li>Địa chỉ: Hà Nội, Việt Nam</li>
               </ul>
            </div>
         </div>
         <div className="border-t border-gray-700 text-center py-4 text-sm">
            © {new Date().getFullYear()} MyApp. All rights reserved.
         </div>
      </footer>
   );
}
