export default function Service() {
   const services = [
      {
         title: "Thiết kế giao diện",
         desc: "Tạo ra những giao diện trực quan, dễ dùng và tối ưu trải nghiệm người dùng.",
         icon: "🎨",
      },
      {
         title: "Phát triển website",
         desc: "Xây dựng website hiện đại, nhanh và thân thiện với SEO.",
         icon: "💻",
      },
      {
         title: "Tối ưu hiệu suất",
         desc: "Cải thiện tốc độ tải trang, tối ưu hiệu năng frontend để mang lại trải nghiệm mượt mà.",
         icon: "⚡",
      },
      {
         title: "Tư vấn & hỗ trợ",
         desc: "Đưa ra giải pháp phù hợp và hỗ trợ kỹ thuật nhanh chóng cho khách hàng.",
         icon: "🤝",
      },
   ];

   return (
      <section className="min-h-screen bg-gray-50 py-16">
         <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
               Dịch vụ của chúng tôi
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto mb-12">
               Chúng tôi cung cấp những giải pháp sáng tạo, giúp bạn xây dựng và
               phát triển thương hiệu trực tuyến hiệu quả.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
               {services.map((s, i) => (
                  <div
                     key={i}
                     className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg transition transform hover:-translate-y-1"
                  >
                     <div className="text-4xl mb-4">{s.icon}</div>
                     <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        {s.title}
                     </h3>
                     <p className="text-gray-600 text-sm">{s.desc}</p>
                  </div>
               ))}
            </div>
         </div>
      </section>
   );
}
