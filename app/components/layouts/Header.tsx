"use client";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/reducers";

export default function Header() {
   const { isLoggedIn, user, loading, logout } = useAuth();
   const [showDropdown, setShowDropdown] = useState(false);
   const cartItems = useSelector((state: RootState) => state.cart.items);
   const cartItemCount = cartItems.reduce(
      (total, item) => total + item.quantity,
      0
   );
   const handleLogout = () => {
      logout();
      setShowDropdown(false);
      window.location.href = "/";
   };
   const menus = [
      { href: "/", title: "Trang chủ" },
      { href: "/about", title: "Giới thiệu" },
      { href: "/service", title: "Dịch vụ" },
      { href: "/contact", title: "Liên hệ" },
   ];

   const getInitials = (name: { firstname: string; lastname: string }) => {
      return `${name.firstname.charAt(0)}${name.lastname.charAt(
         0
      )}`.toUpperCase();
   };

   return (
      <header className="bg-white shadow-sm sticky top-0 z-50">
         <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-orange-600">
               GoSELL
            </Link>

            <nav className="hidden md:flex gap-8 text-gray-700 font-medium">
               {menus.map((i) => (
                  <Link
                     key={i.href}
                     href={i.href}
                     className="hover:text-orange-600 transition"
                  >
                     {i.title}
                  </Link>
               ))}
            </nav>

            <div className="flex items-center gap-4">
               {/* Nút giỏ hàng */}
               <Link
                  href="/cart"
                  className="relative p-2 hover:bg-gray-100 rounded-lg transition"
               >
                  <svg
                     className="w-6 h-6 text-gray-700"
                     fill="none"
                     stroke="currentColor"
                     viewBox="0 0 24 24"
                  >
                     <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                     />
                  </svg>   
                  {/* Badge số lượng sản phẩm - Hiển thị khi có sản phẩm */}
                  {cartItemCount > 0 && (
                     <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                        {cartItemCount}
                     </span>
                  )}
               </Link>

               {!loading && (
                  <>
                     {!isLoggedIn ? (
                        <div className="hidden md:flex items-center gap-4">
                           <Link
                              href="/account/login"
                              className="text-gray-600 hover:text-orange-600 font-medium transition"
                           >
                              Đăng nhập
                           </Link>
                           <Link
                              href="/account/register"
                              className="bg-orange-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-700 transition"
                           >
                              Đăng ký
                           </Link>
                        </div>
                     ) : (
                        <div className="relative">
                           <button
                              onClick={() => setShowDropdown(!showDropdown)}
                              className="flex items-center gap-3 hover:bg-gray-50 px-3 py-2 rounded-lg transition"
                           >
                              <div className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center font-semibold">
                                 {user && getInitials(user.name)}
                              </div>
                              <div className="text-left hidden lg:block">
                                 <div className="text-sm font-semibold text-gray-800">
                                    {user &&
                                       `${user.name.firstname} ${user.name.lastname}`}
                                 </div>
                                 <div className="text-xs text-gray-500">
                                    @{user?.username}
                                 </div>
                              </div>
                              <svg
                                 className={`w-4 h-4 text-gray-600 transition-transform ${
                                    showDropdown ? "rotate-180" : ""
                                 }`}
                                 fill="none"
                                 stroke="currentColor"
                                 viewBox="0 0 24 24"
                              >
                                 <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M19 9l-7 7-7-7"
                                 />
                              </svg>
                           </button>

                           {showDropdown && (
                              <>
                                 <div
                                    className="fixed inset-0 z-10"
                                    onClick={() => setShowDropdown(false)}
                                 />
                                 <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-20">
                                    <div className="px-4 py-3 border-b border-gray-200">
                                       <div className="text-sm font-semibold text-gray-800">
                                          {user &&
                                             `${user.name.firstname} ${user.name.lastname}`}
                                       </div>
                                       <div className="text-xs text-gray-500 mt-1">
                                          {user?.email}
                                       </div>
                                    </div>

                                    <Link
                                       href="/profile"
                                       className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
                                       onClick={() => setShowDropdown(false)}
                                    >
                                       <svg
                                          className="w-4 h-4"
                                          fill="none"
                                          stroke="currentColor"
                                          viewBox="0 0 24 24"
                                       >
                                          <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             strokeWidth={2}
                                             d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                          />
                                       </svg>
                                       Trang cá nhân
                                    </Link>

                                    <Link
                                       href="/settings"
                                       className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition"
                                       onClick={() => setShowDropdown(false)}
                                    >
                                       <svg
                                          className="w-4 h-4"
                                          fill="none"
                                          stroke="currentColor"
                                          viewBox="0 0 24 24"
                                       >
                                          <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             strokeWidth={2}
                                             d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                                          />
                                          <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             strokeWidth={2}
                                             d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                                          />
                                       </svg>
                                       Cài đặt
                                    </Link>

                                    <div className="border-t border-gray-200 my-2" />

                                    <button
                                       onClick={handleLogout}
                                       className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition w-full"
                                    >
                                       <svg
                                          className="w-4 h-4"
                                          fill="none"
                                          stroke="currentColor"
                                          viewBox="0 0 24 24"
                                       >
                                          <path
                                             strokeLinecap="round"
                                             strokeLinejoin="round"
                                             strokeWidth={2}
                                             d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                                          />
                                       </svg>
                                       Đăng xuất
                                    </button>
                                 </div>
                              </>
                           )}
                        </div>
                     )}
                  </>
               )}

               {loading && (
                  <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse" />
               )}
            </div>
         </div>
      </header>
   );
}
