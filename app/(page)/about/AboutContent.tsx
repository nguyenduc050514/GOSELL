export default function AboutContent() {
   return (
      <section className="bg-gray-50 py-20">
         <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
               <img
                  src="https://cdn-icons-png.flaticon.com/512/8090/8090403.png"
                  alt="About Illustration"
                  className="w-80 h-80 object-contain rounded-2xl shadow-md"
               />
            </div>
            <div>
               <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Về chúng tôi
               </h2>
               <p className="text-gray-600 leading-relaxed mb-4">
                  MyApp được thành lập với mục tiêu mang lại các giải pháp công
                  nghệ sáng tạo, giúp doanh nghiệp và cá nhân phát triển mạnh mẽ
                  trong thời đại số.
               </p>
               <p className="text-gray-600 leading-relaxed mb-6">
                  Chúng tôi tập trung vào việc xây dựng sản phẩm tối ưu trải
                  nghiệm người dùng, hiệu suất cao và dễ mở rộng. Đội ngũ của
                  chúng tôi gồm những nhà phát triển, nhà thiết kế và chuyên gia
                  công nghệ đam mê, luôn hướng tới chất lượng tốt nhất.
               </p>

               <a
                  href="/contact"
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
               >
                  Liên hệ ngay
               </a>
            </div>
         </div>
      </section>
   );
}
