// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { FaHome, FaTags, FaShoppingCart, FaBox, FaUser } from "react-icons/fa";

// const menuItems = [
//   { label: "Home", href: "/", icon: <FaHome /> },
//   { label: "Offers", href: "/offers", icon: <FaTags /> },
//   { label: "Cart", href: "/checkout", icon: <FaShoppingCart /> },
//   { label: "Orders", href: "/profile/orders", icon: <FaBox /> },
//   { label: "User", href: "/profile", icon: <FaUser /> },
// ];

// export default function MobileBottomNav() {
//   const pathname = usePathname();

//   const isActiveLink = (href: string) => {
//     if (href === "/") {
//       return pathname === "/";
//     }
//     return pathname === href; // 🔹 exact match only
//   };

//   return (
//     <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50">
//       <ul className="flex justify-around items-center h-16">
//         {menuItems.map((item) => {
//           const isActive = isActiveLink(item.href);
//           return (
//             <li key={item.href}>
//               <Link
//                 href={item.href}
//                 className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition ${
//                   isActive
//                     ? "bg-secondary text-white font-semibold"
//                     : "text-gray-500"
//                 }`}
//               >
//                 <span className="text-lg">{item.icon}</span>
//                 {isActive ? item.label : null}
//               </Link>
//             </li>
//           );
//         })}
//       </ul>
//     </nav>
//   );
// }



"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import { FaHome, FaTags, FaShoppingCart, FaBox, FaUser } from "react-icons/fa";
import ProfileSidebar from "@/app/profile/ProfileSidebar";

const menuItems = [
  { label: "Home", href: "/", icon: <FaHome /> },
  { label: "Offers", href: "/offers", icon: <FaTags /> },
  { label: "Cart", href: "/checkout", icon: <FaShoppingCart /> },
  { label: "Orders", href: "/profile/orders", icon: <FaBox /> },
  { label: "User", href: "/profile", icon: <FaUser />, isSidebar: true }, // 🔹 Mark sidebar item
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleOpenSidebar = () => setIsSidebarOpen(true);
  const handleCloseSidebar = () => setIsSidebarOpen(false);

  const isActiveLink = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href; // exact match only
  };

  return (
    <>
      {/* Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 z-50">
        <ul className="flex justify-around items-center h-16">
          {menuItems.map((item) => {
            const isActive = isActiveLink(item.href);

            // 🔹 If it's the User link, trigger sidebar instead of navigation
            if (item.isSidebar) {
              return (
                <li key={item.href}>
                  <button
                    onClick={handleOpenSidebar}
                    className={`flex items-center gap-1 px-3 py-1 z-10 rounded-full text-xs transition ${
                      isActive
                        ? "bg-secondary text-white font-semibold"
                        : "text-gray-500"
                    }`}
                  >
                    <span className="text-lg">{item.icon}</span>
                    {isActive ? item.label : null}
                  </button>
                </li>
              );
            }

            return (
              <li className=" z-10" key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs transition ${
                    isActive
                      ? "bg-secondary text-white font-semibold"
                      : "text-gray-500"
                  }`}
                >
                  <span className="text-lg">{item.icon}</span>
                  {isActive ? item.label : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* 🔹 Sidebar Drawer for User/Profile */}
      <Transition appear show={isSidebarOpen} as={Fragment}>
        <Dialog
          as="div"
          className="fixed inset-0 z-9 overflow-y-scroll"
          onClose={handleCloseSidebar}
        >
          <div className="fixed inset-y-0 overflow-y-scroll w-full max-w-md outline-none focus:outline-none">
            <Transition.Child
              as={Fragment}
              enter="transition duration-150 transform"
              enterFrom="opacity-0 translate-x-14"
              enterTo="opacity-100 translate-x-0"
              leave="transition duration-200 transform"
              leaveFrom="opacity-100 translate-x-0"
              leaveTo="opacity-0 translate-x-14"
              overflow-y-auto
            >
              <div className="relative z-20 pb-10 block md:hidden">
                <ProfileSidebar closeSideBar={handleCloseSidebar}/>
              </div>
            </Transition.Child>

            <Transition.Child
              as={Fragment}
              enter="duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="duration-200"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="fixed inset-0 bg-neutral-900/60" />
            </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </>
  );
}
