"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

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

interface CartItem extends Product {
   quantity: number;
}

interface CheckoutFormData {
   fullName: string;
   phone: string;
   email: string;
   address: string;
   city: string;
   district: string;
   ward: string;
   note: string;
   paymentMethod: "cod" | "banking" | "card";
}

const CheckoutPage = () => {
   const router = useRouter();
   const [cart, setCart] = useState<CartItem[]>([]);
   const [loading, setLoading] = useState(true);
   const [submitting, setSubmitting] = useState(false);
   const [formData, setFormData] = useState<CheckoutFormData>({
      fullName: "",
      phone: "",
      email: "",
      address: "",
      city: "Hồ Chí Minh",
      district: "",
      ward: "",
      note: "",
      paymentMethod: "cod",
   });
   const [errors, setErrors] = useState<Partial<CheckoutFormData>>({});

   const VND_RATE = 23000;

   useEffect(() => {
      loadCart();
      loadUserInfo();
   }, []);

   const loadCart = () => {
      const savedCart = localStorage.getItem("cart");
      if (savedCart) {
         const cartData = JSON.parse(savedCart);
         if (cartData.length === 0) {
            router.push("/cart");
            return;
         }
         setCart(cartData);
      } else {
         router.push("/cart");
      }
      setLoading(false);
   };

   const loadUserInfo = () => {
      const username =
         localStorage.getItem("username") || sessionStorage.getItem("username");
      if (username) {
         setFormData((prev) => ({
            ...prev,
            fullName: username === "nguyenvanduc" ? "Nguyễn Văn Đức" : username,
         }));
      }
   };

   const handleChange = (
      e: React.ChangeEvent<
         HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
   ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (errors[name as keyof CheckoutFormData]) {
         setErrors((prev) => ({ ...prev, [name]: "" }));
      }
   };

   const validateForm = (): boolean => {
      const newErrors: Partial<CheckoutFormData> = {};

      if (!formData.fullName.trim())
         newErrors.fullName = "Vui lòng nhập họ tên";
      if (!formData.phone.trim())
         newErrors.phone = "Vui lòng nhập số điện thoại";
      else if (!/^[0-9]{10,11}$/.test(formData.phone))
         newErrors.phone = "Số điện thoại không hợp lệ";
      if (!formData.email.trim()) newErrors.email = "Vui lòng nhập email";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
         newErrors.email = "Email không hợp lệ";
      if (!formData.address.trim()) newErrors.address = "Vui lòng nhập địa chỉ";
      if (!formData.district.trim())
         newErrors.district = "Vui lòng chọn quận/huyện";
      if (!formData.ward.trim()) newErrors.ward = "Vui lòng chọn phường/xã";

      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
   };

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      if (!validateForm()) {
         window.scrollTo({ top: 0, behavior: "smooth" });
         return;
      }

      setSubmitting(true);

      // Giả lập API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const orderData = {
         orderId: `ORD${Date.now()}`,
         items: cart,
         customerInfo: formData,
         total: calculateFinalTotal(),
         orderDate: new Date().toISOString(),
      };

      console.log("Order placed:", orderData);

      // Lưu đơn hàng vào localStorage (để tracking)
      const orders = JSON.parse(localStorage.getItem("orders") || "[]");
      orders.push(orderData);
      localStorage.setItem("orders", JSON.stringify(orders));

      // Xóa giỏ hàng
      localStorage.removeItem("cart");

      // Chuyển đến trang success
      router.push(`/checkout/success?orderId=${orderData.orderId}`);
   };

   const calculateTotal = () => {
      return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
   };

   const calculateDiscount = () => {
      return calculateTotal() * 0.1;
   };

   const calculateShipping = () => {
      return 0; // Miễn phí ship
   };

   const calculateFinalTotal = () => {
      return calculateTotal() - calculateDiscount() + calculateShipping();
   };

   if (loading) {
      return (
         <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
         </div>
      );
   }

   return (
      <div className="min-h-screen bg-gray-50">
         {/* Header */}
         <header className="sticky top-0 z-50 bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 py-4">
               <div className="flex items-center justify-center gap-8">
                  <div className="flex items-center gap-2">
                     <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                        1
                     </div>
                     <span className="font-semibold text-orange-500">
                        Giỏ hàng
                     </span>
                  </div>
                  <div className="w-16 h-0.5 bg-orange-500"></div>
                  <div className="flex items-center gap-2">
                     <div className="w-8 h-8 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold">
                        2
                     </div>
                     <span className="font-semibold text-orange-500">
                        Thanh toán
                     </span>
                  </div>
                  <div className="w-16 h-0.5 bg-gray-300"></div>
                  <div className="flex items-center gap-2">
                     <div className="w-8 h-8 bg-gray-300 text-white rounded-full flex items-center justify-center font-bold">
                        3
                     </div>
                     <span className="text-gray-400">Hoàn tất</span>
                  </div>
               </div>
            </div>
         </header>

         <main className="max-w-7xl mx-auto px-4 py-6">
            <div className="grid lg:grid-cols-3 gap-6">
               {/* Form Section */}
               <div className="lg:col-span-2 space-y-6">
                  {/* Thông tin giao hàng */}
                  <div className="bg-white rounded-lg p-6 shadow-sm">
                     <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <span>📍</span> Thông tin giao hàng
                     </h2>

                     <div className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                           <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                 Họ và tên{" "}
                                 <span className="text-red-500">*</span>
                              </label>
                              <input
                                 type="text"
                                 name="fullName"
                                 value={formData.fullName}
                                 onChange={handleChange}
                                 className={`w-full border ${
                                    errors.fullName
                                       ? "border-red-500"
                                       : "border-gray-300"
                                 } p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400`}
                                 placeholder="Nhập họ và tên"
                              />
                              {errors.fullName && (
                                 <p className="text-red-500 text-xs mt-1">
                                    {errors.fullName}
                                 </p>
                              )}
                           </div>

                           <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                 Số điện thoại{" "}
                                 <span className="text-red-500">*</span>
                              </label>
                              <input
                                 type="tel"
                                 name="phone"
                                 value={formData.phone}
                                 onChange={handleChange}
                                 className={`w-full border ${
                                    errors.phone
                                       ? "border-red-500"
                                       : "border-gray-300"
                                 } p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400`}
                                 placeholder="0901234567"
                              />
                              {errors.phone && (
                                 <p className="text-red-500 text-xs mt-1">
                                    {errors.phone}
                                 </p>
                              )}
                           </div>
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
                              className={`w-full border ${
                                 errors.email
                                    ? "border-red-500"
                                    : "border-gray-300"
                              } p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400`}
                              placeholder="email@example.com"
                           />
                           {errors.email && (
                              <p className="text-red-500 text-xs mt-1">
                                 {errors.email}
                              </p>
                           )}
                        </div>

                        <div>
                           <label className="block text-sm font-medium text-gray-700 mb-1">
                              Địa chỉ <span className="text-red-500">*</span>
                           </label>
                           <input
                              type="text"
                              name="address"
                              value={formData.address}
                              onChange={handleChange}
                              className={`w-full border ${
                                 errors.address
                                    ? "border-red-500"
                                    : "border-gray-300"
                              } p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400`}
                              placeholder="Số nhà, tên đường"
                           />
                           {errors.address && (
                              <p className="text-red-500 text-xs mt-1">
                                 {errors.address}
                              </p>
                           )}
                        </div>

                        <div className="grid md:grid-cols-3 gap-4">
                           <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                 Tỉnh/Thành phố{" "}
                                 <span className="text-red-500">*</span>
                              </label>
                              <select
                                 name="city"
                                 value={formData.city}
                                 onChange={handleChange}
                                 className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                              >
                                 <option value="Hồ Chí Minh">
                                    Hồ Chí Minh
                                 </option>
                                 <option value="Hà Nội">Hà Nội</option>
                                 <option value="Đà Nẵng">Đà Nẵng</option>
                              </select>
                           </div>

                           <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                 Quận/Huyện{" "}
                                 <span className="text-red-500">*</span>
                              </label>
                              <input
                                 type="text"
                                 name="district"
                                 value={formData.district}
                                 onChange={handleChange}
                                 className={`w-full border ${
                                    errors.district
                                       ? "border-red-500"
                                       : "border-gray-300"
                                 } p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400`}
                                 placeholder="Quận 1"
                              />
                              {errors.district && (
                                 <p className="text-red-500 text-xs mt-1">
                                    {errors.district}
                                 </p>
                              )}
                           </div>

                           <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                 Phường/Xã{" "}
                                 <span className="text-red-500">*</span>
                              </label>
                              <input
                                 type="text"
                                 name="ward"
                                 value={formData.ward}
                                 onChange={handleChange}
                                 className={`w-full border ${
                                    errors.ward
                                       ? "border-red-500"
                                       : "border-gray-300"
                                 } p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400`}
                                 placeholder="Phường Bến Nghé"
                              />
                              {errors.ward && (
                                 <p className="text-red-500 text-xs mt-1">
                                    {errors.ward}
                                 </p>
                              )}
                           </div>
                        </div>

                        <div>
                           <label className="block text-sm font-medium text-gray-700 mb-1">
                              Ghi chú (không bắt buộc)
                           </label>
                           <textarea
                              name="note"
                              value={formData.note}
                              onChange={handleChange}
                              rows={3}
                              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
                              placeholder="Ghi chú thêm về đơn hàng..."
                           />
                        </div>
                     </div>
                  </div>

                  {/* Phương thức thanh toán */}
                  <div className="bg-white rounded-lg p-6 shadow-sm">
                     <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                        <span>💳</span> Phương thức thanh toán
                     </h2>

                     <div className="space-y-3">
                        <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-400 transition">
                           <input
                              type="radio"
                              name="paymentMethod"
                              value="cod"
                              checked={formData.paymentMethod === "cod"}
                              onChange={handleChange}
                              className="w-5 h-5 accent-orange-500"
                           />
                           <div className="flex-1">
                              <div className="font-semibold">
                                 Thanh toán khi nhận hàng (COD)
                              </div>
                              <div className="text-sm text-gray-500">
                                 Thanh toán bằng tiền mặt khi nhận hàng
                              </div>
                           </div>
                        </label>

                        <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-400 transition">
                           <input
                              type="radio"
                              name="paymentMethod"
                              value="banking"
                              checked={formData.paymentMethod === "banking"}
                              onChange={handleChange}
                              className="w-5 h-5 accent-orange-500"
                           />
                           <div className="flex-1">
                              <div className="font-semibold">
                                 Chuyển khoản ngân hàng
                              </div>
                              <div className="text-sm text-gray-500">
                                 Chuyển khoản qua Internet Banking
                              </div>
                           </div>
                        </label>

                        <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-orange-400 transition">
                           <input
                              type="radio"
                              name="paymentMethod"
                              value="card"
                              checked={formData.paymentMethod === "card"}
                              onChange={handleChange}
                              className="w-5 h-5 accent-orange-500"
                           />
                           <div className="flex-1">
                              <div className="font-semibold">
                                 Thẻ tín dụng/Ghi nợ
                              </div>
                              <div className="text-sm text-gray-500">
                                 Visa, Mastercard, JCB
                              </div>
                           </div>
                        </label>
                     </div>
                  </div>
               </div>

               {/* Order Summary */}
               <div className="lg:col-span-1">
                  <div className="bg-white rounded-lg p-6 shadow-sm sticky top-20">
                     <h2 className="text-lg font-bold mb-4">
                        Đơn hàng ({cart.length} sản phẩm)
                     </h2>

                     {/* Products List */}
                     <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                        {cart.map((item) => (
                           <div key={item.id} className="flex gap-3">
                              <div className="relative w-16 h-16 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                                 <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="object-contain p-1"
                                 />
                                 <div className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                                    {item.quantity}
                                 </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                 <p className="text-sm font-medium line-clamp-2">
                                    {item.title}
                                 </p>
                                 <p className="text-sm text-gray-600 mt-1">
                                    {(item.price * VND_RATE).toLocaleString(
                                       "vi-VN"
                                    )}
                                    ₫ × {item.quantity}
                                 </p>
                              </div>
                           </div>
                        ))}
                     </div>

                     {/* Price Summary */}
                     <div className="space-y-3 mb-4 pt-4 border-t">
                        <div className="flex justify-between text-sm">
                           <span className="text-gray-600">Tạm tính</span>
                           <span className="font-semibold">
                              {(calculateTotal() * VND_RATE).toLocaleString(
                                 "vi-VN"
                              )}
                              ₫
                           </span>
                        </div>
                        <div className="flex justify-between text-sm">
                           <span className="text-gray-600">Giảm giá</span>
                           <span className="text-green-600 font-semibold">
                              -{" "}
                              {(calculateDiscount() * VND_RATE).toLocaleString(
                                 "vi-VN"
                              )}
                              ₫
                           </span>
                        </div>
                        <div className="flex justify-between text-sm">
                           <span className="text-gray-600">Phí vận chuyển</span>
                           <span className="text-green-600 font-semibold">
                              Miễn phí
                           </span>
                        </div>
                     </div>

                     <div className="border-t pt-4 mb-4">
                        <div className="flex justify-between items-center">
                           <span className="font-bold text-lg">Tổng cộng</span>
                           <span className="text-red-600 font-bold text-2xl">
                              {(
                                 calculateFinalTotal() * VND_RATE
                              ).toLocaleString("vi-VN")}
                              ₫
                           </span>
                        </div>
                     </div>

                     <button
                        onClick={handleSubmit}
                        disabled={submitting}
                        className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-3 rounded-lg hover:scale-105 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                     >
                        {submitting ? "Đang xử lý..." : "ĐẶT HÀNG"}
                     </button>

                     <Link
                        href="/cart"
                        className="block text-center text-sm text-gray-600 hover:text-orange-600 mt-4 font-medium"
                     >
                        ← Quay lại giỏ hàng
                     </Link>
                  </div>
               </div>
            </div>
         </main>
      </div>
   );
};

export default CheckoutPage;
