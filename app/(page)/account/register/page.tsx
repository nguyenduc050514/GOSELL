"use client";
import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
   const [showPassword, setShowPassword] = useState(false);
   const [formData, setFormData] = useState({
      name: "",
      email: "",
      username: "",
      password: "",
      phone: "",
   });
   const [agreedToTerms, setAgreedToTerms] = useState(false);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");
   const [success, setSuccess] = useState(false);

   const handleChange = (e: any) => {
      setFormData({
         ...formData,
         [e.target.name]: e.target.value,
      });
      setError("");
   };

   const handleSubmit = async (e: any) => {
      e.preventDefault();
      setError("");

      // Validation
      if (
         !formData.name ||
         !formData.email ||
         !formData.username ||
         !formData.password
      ) {
         setError("Vui lòng điền đầy đủ thông tin bắt buộc");
         return;
      }

      if (!agreedToTerms) {
         setError("Vui lòng đồng ý với điều khoản dịch vụ");
         return;
      }

      if (formData.password.length < 6) {
         setError("Mật khẩu phải có ít nhất 6 ký tự");
         return;
      }

      setLoading(true);

      try {
         // Gọi API FakeStore để tạo user mới
         const response = await fetch("https://fakestoreapi.com/users", {
            method: "POST",
            headers: {
               "Content-Type": "application/json",
            },
            body: JSON.stringify({
               email: formData.email,
               username: formData.username,
               password: formData.password,
               name: {
                  firstname: formData.name.split(" ")[0],
                  lastname:
                     formData.name.split(" ").slice(1).join(" ") ||
                     formData.name.split(" ")[0],
               },
               address: {
                  city: "Ho Chi Minh",
                  street: "",
                  number: 0,
                  zipcode: "",
                  geolocation: {
                     lat: "",
                     long: "",
                  },
               },
               phone: formData.phone || "",
            }),
         });

         const data = await response.json();

         if (response.ok) {
            setSuccess(true);
            console.log("User created:", data);

            // Reset form
            setFormData({
               name: "",
               email: "",
               username: "",
               password: "",
               phone: "",
            });
            setAgreedToTerms(false);

            // Có thể redirect sau 2 giây
            setTimeout(() => {
               // window.location.href = '/account/login';
            }, 2000);
         } else {
            setError(data.message || "Đăng ký thất bại. Vui lòng thử lại.");
         }
      } catch (err) {
         console.error("Register error:", err);
         setError("Có lỗi xảy ra. Vui lòng kiểm tra kết nối mạng.");
      } finally {
         setLoading(false);
      }
   };

   return (
      <div className="min-h-screen flex bg-gray-50">
         <div className="flex flex-col justify-center px-10 md:px-20 w-full md:w-1/2 bg-white mx-auto">
            <div className="max-w-md w-full mx-auto">
               <h1 className="text-3xl font-bold text-blue-600 mb-8 select-none">
                  MyApp
               </h1>
               <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                  Tạo tài khoản mới
               </h2>
               <p className="text-gray-500 mb-8">
                  Nhập thông tin của bạn để đăng ký tài khoản.
               </p>

               {success && (
                  <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
                     ✓ Đăng ký thành công! Đang chuyển hướng...
                  </div>
               )}

               {error && (
                  <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
                     {error}
                  </div>
               )}

               <div className="space-y-5">
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                        Họ và tên <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Nhập họ và tên"
                        className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        disabled={loading}
                     />
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tên đăng nhập <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Nhập tên đăng nhập"
                        className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        disabled={loading}
                     />
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email <span className="text-red-500">*</span>
                     </label>
                     <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Nhập email của bạn"
                        className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        disabled={loading}
                     />
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                        Số điện thoại (tùy chọn)
                     </label>
                     <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Nhập số điện thoại"
                        className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        disabled={loading}
                     />
                  </div>

                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                        Mật khẩu <span className="text-red-500">*</span>
                     </label>
                     <div className="relative">
                        <input
                           type={showPassword ? "text" : "password"}
                           name="password"
                           value={formData.password}
                           onChange={handleChange}
                           placeholder="Tạo mật khẩu (tối thiểu 6 ký tự)"
                           className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 pr-10"
                           disabled={loading}
                        />
                        <button
                           type="button"
                           onClick={() => setShowPassword(!showPassword)}
                           className="absolute right-3 top-3 text-gray-500 hover:text-gray-700 text-sm select-none"
                           disabled={loading}
                        >
                           {showPassword ? "Ẩn" : "Hiện"}
                        </button>
                     </div>
                  </div>

                  <div className="flex items-start gap-2 text-sm text-gray-600">
                     <input
                        type="checkbox"
                        className="mt-1 accent-blue-600"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        disabled={loading}
                     />
                     <p>
                        Tôi đồng ý với{" "}
                        <Link
                           href="#"
                           className="text-blue-600 hover:underline"
                        >
                           điều khoản dịch vụ
                        </Link>{" "}
                        và{" "}
                        <a href="#" className="text-blue-600 hover:underline">
                           chính sách bảo mật
                        </a>
                        .
                     </p>
                  </div>

                  <button
                     type="button"
                     onClick={handleSubmit}
                     disabled={loading}
                     className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-150 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                     {loading ? "Đang xử lý..." : "Đăng ký"}
                  </button>

                  <p className="text-center text-gray-600 mt-4 text-sm">
                     Đã có tài khoản?{" "}
                     <Link
                        href="/account/login"
                        className="text-blue-600 font-medium hover:underline"
                     >
                        Đăng nhập ngay
                     </Link>
                  </p>
               </div>
            </div>
         </div>
      </div>
   );
}
