"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const CheckoutSuccessPage = () => {
   const searchParams = useSearchParams();
   const orderId = searchParams.get("orderId");
   const [orderData, setOrderData] = useState<any>(null);

   useEffect(() => {
      if (orderId) {
         const orders = JSON.parse(localStorage.getItem("orders") || "[]");
         const order = orders.find((o: any) => o.orderId === orderId);
         setOrderData(order);
      }
   }, [orderId]);

   const VND_RATE = 23000;

   return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
         <div className="max-w-2xl w-full">
            {/* Success Animation */}
            <div className="text-center mb-8">
               <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4 animate-bounce">
                  <svg
                     className="w-10 h-10 text-green-500"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                     />
                  </svg>
               </div>
               <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Đặt hàng thành công!
               </h1>
               <p className="text-gray-600">
                  Cảm ơn bạn đã mua hàng. Đơn hàng của bạn đã được tiếp nhận.
               </p>
            </div>

            {/* Order Info Card */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
               <div className="flex items-center justify-between pb-4 mb-4 border-b">
                  <div>
                     <p className="text-sm text-gray-500">Mã đơn hàng</p>
                     <p className="text-lg font-bold text-orange-600">
                        {orderId}
                     </p>
                  </div>
                  <div className="text-right">
                     <p className="text-sm text-gray-500">Trạng thái</p>
                     <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-3 py-1 rounded-full">
                        Đang xử lý
                     </span>
                  </div>
               </div>

               {orderData && (
                  <>
                     {/* Customer Info */}
                     <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                           <span>👤</span> Thông tin người nhận
                        </h3>
                        <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                           <div className="flex justify-between">
                              <span className="text-gray-600">Họ tên:</span>
                              <span className="font-medium">
                                 {orderData.customerInfo.fullName}
                              </span>
                           </div>
                           <div className="flex justify-between">
                              <span className="text-gray-600">
                                 Số điện thoại:
                              </span>
                              <span className="font-medium">
                                 {orderData.customerInfo.phone}
                              </span>
                           </div>
                           <div className="flex justify-between">
                              <span className="text-gray-600">Email:</span>
                              <span className="font-medium">
                                 {orderData.customerInfo.email}
                              </span>
                           </div>
                           <div className="flex justify-between items-start">
                              <span className="text-gray-600">Địa chỉ:</span>
                              <span className="font-medium text-right max-w-xs">
                                 {orderData.customerInfo.address},{" "}
                                 {orderData.customerInfo.ward},{" "}
                                 {orderData.customerInfo.district},{" "}
                                 {orderData.customerInfo.city}
                              </span>
                           </div>
                        </div>
                     </div>

                     {/* Products */}
                     <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                           <span>📦</span> Sản phẩm ({orderData.items.length})
                        </h3>
                        <div className="space-y-3">
                           {orderData.items.map((item: any) => (
                              <div
                                 key={item.id}
                                 className="flex justify-between items-center text-sm"
                              >
                                 <div className="flex-1">
                                    <p className="font-medium line-clamp-1">
                                       {item.title}
                                    </p>
                                    <p className="text-gray-500">
                                       Số lượng: {item.quantity}
                                    </p>
                                 </div>
                                 <p className="font-semibold">
                                    {(
                                       item.price *
                                       item.quantity *
                                       VND_RATE
                                    ).toLocaleString("vi-VN")}
                                    ₫
                                 </p>
                              </div>
                           ))}
                        </div>
                     </div>

                     {/* Payment Method */}
                     <div className="mb-6">
                        <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                           <span>💳</span> Phương thức thanh toán
                        </h3>
                        <div className="bg-gray-50 rounded-lg p-4">
                           <p className="text-sm font-medium">
                              {orderData.customerInfo.paymentMethod === "cod"
                                 ? "💵 Thanh toán khi nhận hàng (COD)"
                                 : orderData.customerInfo.paymentMethod ===
                                   "banking"
                                 ? "🏦 Chuyển khoản ngân hàng"
                                 : "💳 Thẻ tín dụng/Ghi nợ"}
                           </p>
                        </div>
                     </div>

                     {/* Total */}
                     <div className="border-t pt-4">
                        <div className="flex justify-between items-center">
                           <span className="text-lg font-bold">
                              Tổng thanh toán:
                           </span>
                           <span className="text-2xl font-bold text-red-600">
                              {(orderData.total * VND_RATE).toLocaleString(
                                 "vi-VN"
                              )}
                              ₫
                           </span>
                        </div>
                     </div>
                  </>
               )}
            </div>

            {/* Next Steps */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
               <h3 className="font-semibold text-blue-900 mb-3">
                  📋 Bước tiếp theo
               </h3>
               <ul className="space-y-2 text-sm text-blue-800">
                  <li className="flex items-start gap-2">
                     <span>✓</span>
                     <span>
                        Chúng tôi đã gửi email xác nhận đơn hàng đến{" "}
                        {orderData?.customerInfo.email}
                     </span>
                  </li>
                  <li className="flex items-start gap-2">
                     <span>✓</span>
                     <span>Đơn hàng sẽ được xử lý trong vòng 24h làm việc</span>
                  </li>
                  <li className="flex items-start gap-2">
                     <span>✓</span>
                     <span>
                        Bạn có thể theo dõi trạng thái đơn hàng qua email hoặc
                        số điện thoại
                     </span>
                  </li>
                  <li className="flex items-start gap-2">
                     <span>✓</span>
                     <span>Liên hệ hotline: 1900-xxxx nếu cần hỗ trợ</span>
                  </li>
               </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
               <Link
                  href="/"
                  className="flex-1 bg-orange-500 text-white text-center font-semibold py-3 rounded-lg hover:bg-orange-600 transition"
               >
                  Tiếp tục mua sắm
               </Link>
               <button
                  onClick={() => window.print()}
                  className="flex-1 bg-white border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 transition"
               >
                  In đơn hàng
               </button>
            </div>

            {/* Support */}
            <div className="text-center mt-8 text-sm text-gray-500">
               <p>
                  Cần hỗ trợ?{" "}
                  <a
                     href="mailto:support@myapp.com"
                     className="text-orange-600 hover:underline font-medium"
                  >
                     Liên hệ chúng tôi
                  </a>
               </p>
            </div>
         </div>
      </div>
   );
};

export default CheckoutSuccessPage;
