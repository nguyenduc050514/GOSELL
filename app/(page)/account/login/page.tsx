"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, ChangeEvent, KeyboardEvent } from "react";
import { useAuth } from "../../../contexts/AuthContext";

interface LoginFormData {
   username: string;
   password: string;
}

export default function LoginPage() {
   const router = useRouter();
   const { login } = useAuth(); // Lấy hàm login từ context

   const [showPassword, setShowPassword] = useState(false);
   const [formData, setFormData] = useState<LoginFormData>({
      username: "",
      password: "",
   });
   const [rememberMe, setRememberMe] = useState(false);
   const [loading, setLoading] = useState(false);
   const [error, setError] = useState("");
   const [success, setSuccess] = useState(false);

   const VALID_USERNAME = "nguyenvanduc";
   const VALID_PASSWORD = "123123";

   const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
      setFormData({
         ...formData,
         [e.target.name]: e.target.value,
      });
      setError("");
   };

   const handleSubmit = async (): Promise<void> => {
      setError("");

      if (!formData.username || !formData.password) {
         setError("Vui lòng điền đầy đủ thông tin");
         return;
      }

      setLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 800));

      try {
         if (
            formData.username === VALID_USERNAME &&
            formData.password === VALID_PASSWORD
         ) {
            setSuccess(true);

            // Gọi hàm login từ context
            login(formData.username, rememberMe);

            setFormData({ username: "", password: "" });

            setTimeout(() => {
               router.push("/");
            }, 1000);
         } else {
            setError("Tên đăng nhập hoặc mật khẩu không đúng");
         }
      } catch (err) {
         console.error("Login error:", err);
         setError("Có lỗi xảy ra. Vui lòng thử lại.");
      } finally {
         setLoading(false);
      }
   };

   const handleKeyPress = (e: KeyboardEvent<HTMLInputElement>): void => {
      if (e.key === "Enter") {
         handleSubmit();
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
                  Chào mừng trở lại
               </h2>
               <p className="text-gray-500 mb-8">
                  Vui lòng đăng nhập để tiếp tục sử dụng dịch vụ.
               </p>

               {success && (
                  <div className="mb-4 p-4 bg-green-50 border border-green-200 text-green-700 rounded-lg">
                     ✓ Đăng nhập thành công! Đang chuyển hướng...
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
                        Tên đăng nhập
                     </label>
                     <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        onKeyPress={handleKeyPress}
                        placeholder="Nhập tên đăng nhập"
                        className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        disabled={loading}
                     />
                  </div>
                  <div>
                     <label className="block text-sm font-medium text-gray-700 mb-1">
                        Mật khẩu
                     </label>
                     <div className="relative">
                        <input
                           type={showPassword ? "text" : "password"}
                           name="password"
                           value={formData.password}
                           onChange={handleChange}
                           onKeyPress={handleKeyPress}
                           placeholder="Nhập mật khẩu"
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

                  <div className="flex justify-between items-center text-sm">
                     <label className="flex items-center gap-2 text-gray-600">
                        <input
                           type="checkbox"
                           className="accent-blue-600"
                           checked={rememberMe}
                           onChange={(e) => setRememberMe(e.target.checked)}
                           disabled={loading}
                        />
                        Nhớ đăng nhập
                     </label>
                     <a
                        href="#"
                        className="text-blue-600 hover:text-blue-700 font-medium"
                     >
                        Quên mật khẩu?
                     </a>
                  </div>

                  <button
                     type="button"
                     onClick={handleSubmit}
                     disabled={loading}
                     className="w-full bg-blue-600 text-white p-3 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-150 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                     {loading ? "Đang xử lý..." : "Đăng nhập"}
                  </button>

                  <p className="text-center text-gray-600 mt-4 text-sm">
                     Chưa có tài khoản?{" "}
                     <Link
                        href="/account/register"
                        className="text-blue-600 font-medium hover:underline"
                     >
                        Đăng ký ngay
                     </Link>
                  </p>
               </div>
            </div>
         </div>
      </div>
   );
}
