export default function Contact() {
   return (
      <section className="min-h-screen bg-gray-50 py-16">
         <div className="max-w-6xl mx-auto px-6">
            {/* Tiêu đề */}
            <div className="text-center mb-12">
               <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
                  Liên hệ với chúng tôi
               </h1>
               <p className="text-gray-600 max-w-2xl mx-auto">
                  Nếu bạn có câu hỏi hoặc cần hỗ trợ, hãy điền thông tin bên
                  dưới. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.
               </p>
            </div>

            {/* Nội dung chính */}
            <div className="grid md:grid-cols-2 gap-10 items-center">
               {/* Thông tin liên hệ */}
               <div>
                  <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                     Thông tin liên hệ
                  </h2>
                  <ul className="space-y-4 text-gray-700">
                     <li>
                        📍 <span className="font-medium">Địa chỉ:</span> Hà Nội,
                        Việt Nam
                     </li>
                     <li>
                        📞 <span className="font-medium">Hotline:</span> 0123
                        456 789
                     </li>
                     <li>
                        ✉️ <span className="font-medium">Email:</span>{" "}
                        contact@myapp.vn
                     </li>
                     <li>
                        🕒 <span className="font-medium">Giờ làm việc:</span>{" "}
                        8:00 - 17:00 (T2 - T6)
                     </li>
                  </ul>
               </div>

               {/* Form liên hệ */}
               <div className="bg-white shadow-md rounded-2xl p-8">
                  <h2 className="text-xl font-semibold text-gray-800 mb-6">
                     Gửi tin nhắn cho chúng tôi
                  </h2>
                  <form className="space-y-4">
                     <div>
                        <label className="block text-gray-700 text-sm mb-1">
                           Họ và tên
                        </label>
                        <input
                           type="text"
                           placeholder="Nhập họ tên..."
                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                     </div>

                     <div>
                        <label className="block text-gray-700 text-sm mb-1">
                           Email
                        </label>
                        <input
                           type="email"
                           placeholder="Nhập email..."
                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        />
                     </div>

                     <div>
                        <label className="block text-gray-700 text-sm mb-1">
                           Tin nhắn
                        </label>
                        <textarea
                           placeholder="Nội dung liên hệ..."
                           className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        ></textarea>
                     </div>

                     <button
                        type="button"
                        className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
                     >
                        Gửi liên hệ
                     </button>
                  </form>
               </div>
            </div>
         </div>
      </section>
   );
}
