(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/lib/config.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// export const API_ENDPOINT = "http://192.168.0.104:8003/";
// export const IMG_ENDPOINT = "http://192.168.0.104:8003/";
// export const API_ENDPOINT = "https://api.renfraenergy.com/"; 
// export const API_ENDPOINT = "https://adrenfraenergy.irepute.in/";
__turbopack_context__.s([
    "API_ENDPOINT",
    ()=>API_ENDPOINT,
    "API_TOKEN",
    ()=>API_TOKEN,
    "IMG_ENDPOINT",
    ()=>IMG_ENDPOINT,
    "capitalizeText",
    ()=>capitalizeText
]);
const API_ENDPOINT = "https://bkrenfraenergy.irepute.in/";
const IMG_ENDPOINT = "https://bkrenfraenergy.irepute.in/";
const API_TOKEN = "Ks8Lp2Qw91Hd@(Za3MnBv7TyKu5pf";
const capitalizeText = (text)=>{
    if (text) {
        return text.charAt(0).toUpperCase() + text.slice(1);
    } else {
        // Handle the case when text is undefined or null
        return "";
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/lib/api.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BASE_URL",
    ()=>BASE_URL,
    "axiosGet",
    ()=>axiosGet,
    "axiosPost",
    ()=>axiosPost,
    "axiosPostForm",
    ()=>axiosPostForm,
    "download",
    ()=>download
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/axios/lib/axios.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/config.js [app-client] (ecmascript)");
;
;
const BASE_URL = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINT"];
const axiosGet = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINT"],
    headers: {
        Authorization: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_TOKEN"]),
        "Content-Type": "application/json"
    }
});
const axiosPost = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINT"],
    headers: {
        Authorization: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_TOKEN"]),
        "Content-Type": "application/json"
    }
});
const axiosPostForm = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].create({
    baseURL: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINT"],
    headers: {
        Authorization: "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$config$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_TOKEN"]),
        "Content-Type": "multipart/form-data"
    }
});
// components/PdfDownloadButton.js
const handleDownload = async (apiUrl, fileName)=>{
    try {
        // Fetch file content from the API using Axios
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$axios$2f$lib$2f$axios$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].get(apiUrl, {
            responseType: "blob"
        });
        const fileBlob = new Blob([
            response.data
        ]);
        // Create a Blob URL for the file
        const fileUrl = URL.createObjectURL(fileBlob);
        // Create a temporary link element
        const link = document.createElement("a");
        link.href = fileUrl;
        // Determine file extension
        const fileExtension = apiUrl.split(".").pop();
        const downloadFileName = fileName || "your_file.".concat(fileExtension);
        link.setAttribute("download", downloadFileName);
        // Trigger the download
        document.body.appendChild(link);
        link.click();
        // Clean up
        document.body.removeChild(link);
    } catch (error) {
        console.error("Error downloading file", error);
    }
};
const download = (apiUrl, fileName)=>{
    handleDownload(apiUrl, fileName);
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Navbar.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "use client";
// import { Suspense, useState, useEffect } from "react";
// import Link from "next/link";
// import Image from "next/image";
// import { usePathname, useSearchParams } from "next/navigation";
// import { axiosGet } from "@/lib/api";
// export function Navbar() {
//   return (
//     <Suspense fallback={null}>
//       <NavbarContent />
//     </Suspense>
//   );
// }
// function NavbarContent() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [solutions, setSolutions] = useState([]);
//   const pathname = usePathname();
//   const searchParams = useSearchParams();
//   const activeTabParam = searchParams.get("tab");
//   /* ---------------- Fetch Solutions ---------------- */
//   useEffect(() => {
//     const fetchSolutions = async () => {
//       try {
//         const response = await axiosGet.get(
//           "masters/solutions/get/?web_sts=1&active_status=1&order_type=asc&order_field=created_date"
//         );
//         setSolutions(response.data.data || []);
//       } catch (error) {
//         console.error("Navbar Solutions Error:", error);
//       }
//     };
//     fetchSolutions();
//   }, []);
//   /* ---------------- Navigation ---------------- */
//   const navItems = [
//     { label: "Home", href: "/" },
//     { label: "About Us", href: "/about" },
//     {
//       label: "Our Solutions",
//       href: "/solutions",
//       children: solutions,
//     },
//     {
//       label: "Investor Relations",
//       children: [
//         {
//           title: "DRHP Documents",
//           href: "/investor-relations?tab=drhp",
//           tabId: "drhp",
//         },
//         {
//           title: "Management",
//           href: "/investor-relations?tab=management",
//           tabId: "management",
//         },
//         {
//           title: "REG 46",
//           href: "/investor-relations?tab=reg46",
//           tabId: "reg46",
//         },
//         {
//           title: "Financials",
//           href: "/investor-relations?tab=financials",
//           tabId: "financials",
//         },
//         {
//           title: "Investor Contacts",
//           href: "/investor-relations?tab=investor",
//           tabId: "investor",
//         },
//         {
//           title: "SEBI AVS",
//           href: "/investor-relations?tab=sebi",
//           tabId: "sebi",
//         },
//         {
//           title: "Stock Exchange Compliance",
//           href: "/investor-relations?tab=compliance",
//           tabId: "compliance",
//         },
//         // {
//         //   title: "News Paper Publication",
//         //   href: "/investor-relations?tab=newspaper",
//         //   tabId: "newspaper",
//         // },
//       ],
//     },
//     { label: "Projects", href: "/projects" },
//     { label: "IMS @ Renfra", href: "/ims@renfra" },
//     { label: "News & Media", href: "/news" },
//     { label: "Career", href: "/career" },
//     // { label: "Corporate", href: "/corporate" },
//     { label: "Contact Us", href: "/contact" },
//   ];
//   const isActive = (href) => {
//     if (href === "/solutions") {
//       return (
//         pathname === "/solutions" ||
//         pathname === "/solutions-details"
//       );
//     }
//     return pathname === href;
//   };
//   // Check if any Investor Relations child tab is currently active
//   const isInvestorChildActive = (tabId) => {
//     return pathname === "/investor-relations" && activeTabParam === tabId;
//   };
//   // Check if Investor Relations parent label should be highlighted
//   const isInvestorRelationsActive = () => {
//     return pathname === "/investor-relations";
//   };
//   const [openMobileMenu, setOpenMobileMenu] = useState(null);
//   const toggleMobileMenu = (label) => {
//     setOpenMobileMenu(openMobileMenu === label ? null : label);
//   };
//   return (
//     <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
//       <div className="max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-20">
//           {/* Logo */}
//           <Link href="/" className="flex items-center gap-2">
//             <Image
//               src="/images/renfra-logo.svg"
//               alt="ReNfra Logo"
//               width={220}
//               height={65}
//               className="object-contain"
//               priority
//             />
//           </Link>
//           {/* Desktop Navigation */}
//           <div className="hidden lg:flex items-center gap-8">
//             {navItems.map((item) => {
//               // Our Solutions Dropdown
//               if (item.label === "Our Solutions") {
//                 return (
//                   <div key={item.label} className="relative group">
//                     <div className="flex items-center gap-1 cursor-pointer font-bold text-[#293E52]">
//                       <Link
//                         href={item.href}
//                         className={`text-sm ${
//                           isActive(item.href)
//                             ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent"
//                             : "hover:text-teal-600"
//                         }`}
//                       >
//                         {item.label}
//                       </Link>
//                       <svg
//                         className="w-4 h-4 transition-transform group-hover:rotate-180"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M19 9l-7 7-7-7"
//                         />
//                       </svg>
//                     </div>
//                     <div className="absolute top-full left-0 mt-3 w-64 bg-white shadow-lg rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
//                       {item.children.length > 0 ? (
//                         item.children.map((child) => (
//                           <Link
//                             key={child.data_uniq_id}
//                             href={`/solutions-details/?id=${child.data_uniq_id}`}
//                             className="block px-5 py-3 text-sm text-[#293E52] hover:bg-gray-100 rounded-xl"
//                           >
//                             {child.title}
//                           </Link>
//                         ))
//                       ) : (
//                         <div className="px-5 py-3 text-sm text-gray-400">
//                           Loading...
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 );
//               }
//               // Investor Relations Dropdown
//               if (item.label === "Investor Relations") {
//                 return (
//                   <div key={item.label} className="relative group">
//                     <div className="flex items-center gap-1 cursor-pointer font-bold text-[#293E52]">
//                       <span
//                         className={`text-sm ${
//                           isInvestorRelationsActive()
//                             ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent"
//                             : "hover:text-teal-600"
//                         }`}
//                       >
//                         Investor Relations
//                       </span>
//                       <svg
//                         className="w-4 h-4 transition-transform group-hover:rotate-180"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth={2}
//                           d="M19 9l-7 7-7-7"
//                         />
//                       </svg>
//                     </div>
//                     <div className="absolute top-full left-0 mt-3 w-72 bg-white shadow-lg rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
//                       {item.children.map((child) => (
//                         <Link
//                           key={child.href}
//                           href={child.href}
//                           className={`block px-5 py-3 text-sm font-medium transition-colors duration-150 ${
//                             isInvestorChildActive(child.tabId)
//                               ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent font-bold"
//                               : "text-[#293E52] hover:bg-gray-100"
//                           }`}
//                         >
//                           {child.title}
//                         </Link>
//                       ))}
//                     </div>
//                   </div>
//                 );
//               }
//               // Normal Menu Items
//               return (
//                 <Link
//                   key={item.label}
//                   href={item.href}
//                   className={`text-sm transition-colors font-bold ${
//                     isActive(item.href)
//                       ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent"
//                       : "text-[#293E52] hover:text-teal-600"
//                   }`}
//                 >
//                   {item.label}
//                 </Link>
//               );
//             })}
//           </div>
//           {/* Mobile menu button */}
//           <div className="lg:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="p-2 rounded-md"
//             >
//               <svg
//                 className="h-6 w-6"
//                 fill="none"
//                 stroke="currentColor"
//                 viewBox="0 0 24 24"
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth={2}
//                   d={
//                     isOpen
//                       ? "M6 18L18 6M6 6l12 12"
//                       : "M4 6h16M4 12h16M4 18h16"
//                   }
//                 />
//               </svg>
//             </button>
//           </div>
//         </div>
//         {/* Mobile Menu */}
//         <div
//           className={`lg:hidden fixed inset-0 bg-white z-50 transition-transform duration-300 overflow-y-auto ${
//             isOpen ? "translate-x-0" : "translate-x-full"
//           }`}
//         >
//           <div className="flex justify-between items-center px-6 pt-6">
//             <Image
//               src="/images/renfra-logo.svg"
//               alt="Logo"
//               width={150}
//               height={50}
//             />
//             <button onClick={() => setIsOpen(false)}>✕</button>
//           </div>
//           <div className="flex flex-col px-6 mt-10 pb-10">
//             {navItems.map((item) =>
//               item.children ? (
//                 <div
//                   key={item.label}
//                   className="border-b border-gray-200 py-3"
//                 >
//                   <button
//                     onClick={() => toggleMobileMenu(item.label)}
//                     className="w-full flex justify-between items-center text-lg font-semibold text-[#293E52]"
//                   >
//                     <span
//                       className={
//                         item.label === "Investor Relations" && isInvestorRelationsActive()
//                           ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent"
//                           : ""
//                       }
//                     >
//                       {item.label}
//                     </span>
//                     <svg
//                       className={`w-5 h-5 transition-transform duration-300 ${
//                         openMobileMenu === item.label ? "rotate-180" : ""
//                       }`}
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth={2}
//                         d="M19 9l-7 7-7-7"
//                       />
//                     </svg>
//                   </button>
//                   {openMobileMenu === item.label && (
//                     <div className="pl-4 pt-3 flex flex-col gap-3">
//                       {item.label === "Our Solutions"
//                         ? item.children.map((child) => (
//                             <Link
//                               key={child.data_uniq_id}
//                               href={`/solutions-details/?id=${child.data_uniq_id}`}
//                               onClick={() => setIsOpen(false)}
//                               className="text-base text-[#293E52]"
//                             >
//                               {child.title}
//                             </Link>
//                           ))
//                         : item.children.map((child) => (
//                             <Link
//                               key={child.href}
//                               href={child.href}
//                               onClick={() => setIsOpen(false)}
//                               className={`text-base font-medium transition-colors ${
//                                 isInvestorChildActive(child.tabId)
//                                   ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent font-bold"
//                                   : "text-[#293E52]"
//                               }`}
//                             >
//                               {child.title}
//                             </Link>
//                           ))}
//                     </div>
//                   )}
//                 </div>
//               ) : (
//                 <Link
//                   key={item.label}
//                   href={item.href}
//                   onClick={() => setIsOpen(false)}
//                   className="border-b border-gray-200 py-4 text-lg font-semibold text-[#293E52]"
//                 >
//                   {item.label}
//                 </Link>
//               )
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// }
__turbopack_context__.s([
    "Navbar",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function Navbar() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: null,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(NavbarContent, {}, void 0, false, {
            fileName: "[project]/src/components/Navbar.jsx",
            lineNumber: 409,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Navbar.jsx",
        lineNumber: 408,
        columnNumber: 5
    }, this);
}
_c = Navbar;
function NavbarContent() {
    _s();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [solutions, setSolutions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [investorRelations, setInvestorRelations] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [loadingSolutions, setLoadingSolutions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [loadingInvestor, setLoadingInvestor] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [hasMounted, setHasMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const activeTabParam = searchParams.get("tab");
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavbarContent.useEffect": ()=>{
            setHasMounted(true);
        }
    }["NavbarContent.useEffect"], []);
    /* ---------------- Fetch Solutions ---------------- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavbarContent.useEffect": ()=>{
            const fetchSolutions = {
                "NavbarContent.useEffect.fetchSolutions": async ()=>{
                    try {
                        var _response_data;
                        setLoadingSolutions(true);
                        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosGet"].get("masters/solutions/get/?web_sts=1&active_status=1&order_type=asc&order_field=created_date");
                        console.log("[v0] Solutions Response:", response.data);
                        setSolutions((((_response_data = response.data) === null || _response_data === void 0 ? void 0 : _response_data.data) || []).filter({
                            "NavbarContent.useEffect.fetchSolutions": (item)=>{
                                var _item_title, _item_title1, _item_title2, _item_title3;
                                return !((_item_title = item.title) === null || _item_title === void 0 ? void 0 : _item_title.toLowerCase().includes("operations")) && !((_item_title1 = item.title) === null || _item_title1 === void 0 ? void 0 : _item_title1.toLowerCase().includes("maintenance")) && !((_item_title2 = item.title) === null || _item_title2 === void 0 ? void 0 : _item_title2.toLowerCase().includes("o&m")) && !((_item_title3 = item.title) === null || _item_title3 === void 0 ? void 0 : _item_title3.toLowerCase().includes("o & m"));
                            }
                        }["NavbarContent.useEffect.fetchSolutions"]));
                    } catch (error) {
                        console.error("Navbar Solutions Error:", error);
                        setSolutions([]);
                    } finally{
                        setLoadingSolutions(false);
                    }
                }
            }["NavbarContent.useEffect.fetchSolutions"];
            fetchSolutions();
        }
    }["NavbarContent.useEffect"], []);
    /* ---------------- Fetch Investor Relations ---------------- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "NavbarContent.useEffect": ()=>{
            const fetchInvestorRelations = {
                "NavbarContent.useEffect.fetchInvestorRelations": async ()=>{
                    try {
                        var _response_data;
                        setLoadingInvestor(true);
                        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosGet"].get("masters/investors/get/?web_sts=1&active_status=1&order_type=asc&order_field=created_date");
                        console.log("[v0] Investor Relations Response:", response.data);
                        // FIX: Extract data.data just like Solutions
                        setInvestorRelations(((_response_data = response.data) === null || _response_data === void 0 ? void 0 : _response_data.data) || []);
                    } catch (error) {
                        console.error("Navbar Investor Relations Error:", error);
                        setInvestorRelations([]);
                    } finally{
                        setLoadingInvestor(false);
                    }
                }
            }["NavbarContent.useEffect.fetchInvestorRelations"];
            fetchInvestorRelations();
        }
    }["NavbarContent.useEffect"], []);
    const solutionMenuItems = [
        ...solutions.map((solution)=>({
                ...solution,
                href: "/solutions-details/?id=".concat(solution.data_uniq_id)
            })),
        {
            title: "BESS Solar Tracking",
            href: "/bess-solar-tracking"
        }
    ];
    /* ---------------- Navigation ---------------- */ const navItems = [
        {
            label: "Home",
            href: "/"
        },
        {
            label: "About Us",
            href: "/about",
            children: [
                {
                    title: "Our Profile",
                    href: "/about"
                },
                {
                    title: "Clients",
                    href: "/clients"
                }
            ]
        },
        {
            label: "Our Solutions",
            href: "/solutions/",
            children: solutionMenuItems
        },
        {
            label: "Investor Relations",
            children: investorRelations
        },
        {
            label: "Projects",
            href: "/projects"
        },
        {
            label: "O & M",
            href: "/operations-maintenance"
        },
        {
            label: "IMS @ Renfra",
            href: "/ims@renfra"
        },
        {
            label: "News & Media",
            href: "/news"
        },
        {
            label: "Career",
            href: "/career"
        },
        {
            label: "Contact Us",
            href: "/contact"
        }
    ];
    const normalizePath = (path)=>path === "/" ? "/" : path.replace(/\/+$/, "");
    const currentPath = normalizePath(pathname || "/");
    const isPathActive = (path)=>{
        const normalizedPath = normalizePath(path);
        return currentPath === normalizedPath || normalizedPath !== "/" && currentPath.startsWith("".concat(normalizedPath, "/"));
    };
    const relatedRoutes = {
        "/about": [
            "/clients"
        ],
        "/solutions": [
            "/solutions-details",
            "/bess-solar-tracking"
        ],
        "/operations-maintenance": [
            "/operations-maintenance-1"
        ],
        "/news": [
            "/news-details"
        ],
        "/career": [
            "/career-details"
        ]
    };
    const isActive = (href)=>{
        const normalizedHref = normalizePath(href);
        if (normalizedHref === "/operations-maintenance" && !hasMounted) {
            return false;
        }
        return [
            normalizedHref,
            ...relatedRoutes[normalizedHref] || []
        ].some(isPathActive);
    };
    const isInvestorChildActive = (tabId)=>{
        return isPathActive("/investor-relations") && activeTabParam === tabId;
    };
    const isInvestorRelationsActive = ()=>isPathActive("/investor-relations");
    const isAboutActive = ()=>isActive("/about");
    const isSolutionChildActive = (child)=>child.href ? isPathActive(child.href) : isPathActive("/solutions-details") && searchParams.get("id") === child.data_uniq_id;
    const [openMobileMenu, setOpenMobileMenu] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const toggleMobileMenu = (label)=>{
        setOpenMobileMenu(openMobileMenu === label ? null : label);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "bg-white border-b border-gray-200 sticky top-0 z-50",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex justify-between items-center h-20",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "flex items-center gap-2",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                src: "/images/renfra-logo.svg",
                                alt: "ReNfra Logo",
                                width: 220,
                                height: 65,
                                className: "object-contain",
                                priority: true
                            }, void 0, false, {
                                fileName: "[project]/src/components/Navbar.jsx",
                                lineNumber: 569,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Navbar.jsx",
                            lineNumber: 568,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden lg:flex items-center gap-8",
                            children: navItems.map((item)=>{
                                // Our Solutions Dropdown
                                if (item.label === "Our Solutions") {
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative group",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-1 cursor-pointer font-bold text-[#293E52]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: item.href,
                                                        "aria-current": isActive(item.href) ? "page" : undefined,
                                                        className: "text-sm ".concat(isActive(item.href) ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent" : "hover:text-teal-600"),
                                                        children: item.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 587,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-4 h-4 transition-transform group-hover:rotate-180",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M19 9l-7 7-7-7"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Navbar.jsx",
                                                            lineNumber: 604,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 598,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Navbar.jsx",
                                                lineNumber: 586,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute top-full left-0 mt-3 w-64 bg-white shadow-lg rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200",
                                                children: loadingSolutions ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "px-5 py-3 text-sm text-gray-400",
                                                    children: "Loading Solutions..."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Navbar.jsx",
                                                    lineNumber: 615,
                                                    columnNumber: 25
                                                }, this) : item.children.length > 0 ? item.children.map((child)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: child.href,
                                                        "aria-current": isSolutionChildActive(child) ? "page" : undefined,
                                                        className: "block px-5 py-3 text-sm rounded-xl ".concat(isSolutionChildActive(child) ? "bg-[#eef9f2] font-semibold text-[#173b42]" : "text-[#293E52] hover:bg-gray-100"),
                                                        children: child.title
                                                    }, child.href, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 620,
                                                        columnNumber: 27
                                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "px-5 py-3 text-sm text-gray-400",
                                                    children: "No solutions available"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Navbar.jsx",
                                                    lineNumber: 636,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Navbar.jsx",
                                                lineNumber: 613,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, item.label, true, {
                                        fileName: "[project]/src/components/Navbar.jsx",
                                        lineNumber: 585,
                                        columnNumber: 19
                                    }, this);
                                }
                                if (item.label === "About Us") {
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative group",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-1 cursor-pointer font-bold text-[#293E52]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: item.href,
                                                        "aria-current": isAboutActive() ? "page" : undefined,
                                                        className: "text-sm ".concat(isAboutActive() ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent" : "hover:text-teal-600"),
                                                        children: item.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 649,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-4 h-4 transition-transform group-hover:rotate-180",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M19 9l-7 7-7-7"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Navbar.jsx",
                                                            lineNumber: 665,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 659,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Navbar.jsx",
                                                lineNumber: 648,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute top-full left-0 mt-3 w-48 bg-white shadow-lg rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200",
                                                children: item.children.map((child)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: child.href,
                                                        "aria-current": isPathActive(child.href) ? "page" : undefined,
                                                        className: "block px-5 py-3 text-sm rounded-xl ".concat(isPathActive(child.href) ? "bg-[#eef9f2] font-semibold text-[#173b42]" : "text-[#293E52] hover:bg-gray-100"),
                                                        children: child.title
                                                    }, child.href, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 675,
                                                        columnNumber: 25
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Navbar.jsx",
                                                lineNumber: 673,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, item.label, true, {
                                        fileName: "[project]/src/components/Navbar.jsx",
                                        lineNumber: 647,
                                        columnNumber: 19
                                    }, this);
                                }
                                // Investor Relations Dropdown
                                if (item.label === "Investor Relations") {
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative group",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-1 cursor-pointer font-bold text-[#293E52]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm ".concat(isInvestorRelationsActive() ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent" : "hover:text-teal-600"),
                                                        "aria-current": isInvestorRelationsActive() ? "page" : undefined,
                                                        children: "Investor Relations"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 700,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-4 h-4 transition-transform group-hover:rotate-180",
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M19 9l-7 7-7-7"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Navbar.jsx",
                                                            lineNumber: 718,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 712,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Navbar.jsx",
                                                lineNumber: 699,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute top-full left-0 mt-3 w-72 bg-white shadow-lg rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200",
                                                children: loadingInvestor ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "px-5 py-3 text-sm text-gray-400",
                                                    children: "Loading Investor Relations..."
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Navbar.jsx",
                                                    lineNumber: 729,
                                                    columnNumber: 25
                                                }, this) : item.children.length > 0 ? item.children.map((child)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/investor-relations?tab=".concat(child.data_uniq_id),
                                                        className: "block px-5 py-3 text-sm font-medium transition-colors duration-150 ".concat(isInvestorChildActive(child.data_uniq_id) ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent font-bold" : "text-[#293E52] hover:bg-gray-100"),
                                                        children: child.title
                                                    }, child.data_uniq_id, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 734,
                                                        columnNumber: 27
                                                    }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "px-5 py-3 text-sm text-gray-400",
                                                    children: "No investor relations available"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Navbar.jsx",
                                                    lineNumber: 746,
                                                    columnNumber: 25
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Navbar.jsx",
                                                lineNumber: 727,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, item.label, true, {
                                        fileName: "[project]/src/components/Navbar.jsx",
                                        lineNumber: 698,
                                        columnNumber: 19
                                    }, this);
                                }
                                // Normal Menu Items
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    "aria-current": isActive(item.href) ? "page" : undefined,
                                    className: "text-sm transition-colors font-bold ".concat(isActive(item.href) ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent" : "text-[#293E52] hover:text-teal-600"),
                                    children: item.label
                                }, item.label, false, {
                                    fileName: "[project]/src/components/Navbar.jsx",
                                    lineNumber: 757,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/Navbar.jsx",
                            lineNumber: 580,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "lg:hidden",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setIsOpen(!isOpen),
                                className: "p-2 rounded-md",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "h-6 w-6",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Navbar.jsx",
                                        lineNumber: 784,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Navbar.jsx",
                                    lineNumber: 778,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/components/Navbar.jsx",
                                lineNumber: 774,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/components/Navbar.jsx",
                            lineNumber: 773,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Navbar.jsx",
                    lineNumber: 565,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "lg:hidden fixed inset-0 bg-white z-50 transition-transform duration-300 overflow-y-auto ".concat(isOpen ? "translate-x-0" : "translate-x-full"),
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex justify-between items-center px-6 pt-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    src: "/images/renfra-logo.svg",
                                    alt: "Logo",
                                    width: 150,
                                    height: 50
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Navbar.jsx",
                                    lineNumber: 805,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setIsOpen(false),
                                    children: "✕"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Navbar.jsx",
                                    lineNumber: 811,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Navbar.jsx",
                            lineNumber: 804,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col px-6 mt-10 pb-10",
                            children: navItems.map((item)=>item.children ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border-b border-gray-200 py-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-full flex justify-between items-center text-lg font-semibold text-[#293E52]",
                                            children: [
                                                item.href ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: item.href,
                                                    onClick: ()=>setIsOpen(false),
                                                    "aria-current": item.label === "About Us" && isAboutActive() || item.label === "Our Solutions" && isActive(item.href) ? "page" : undefined,
                                                    className: item.label === "About Us" && isAboutActive() || item.label === "Our Solutions" && isActive(item.href) ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent" : "",
                                                    children: item.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Navbar.jsx",
                                                    lineNumber: 823,
                                                    columnNumber: 23
                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>toggleMobileMenu(item.label),
                                                    className: "text-left ".concat(item.label === "Investor Relations" && isInvestorRelationsActive() ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent" : ""),
                                                    "aria-current": isInvestorRelationsActive() ? "page" : undefined,
                                                    children: item.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Navbar.jsx",
                                                    lineNumber: 843,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    onClick: ()=>toggleMobileMenu(item.label),
                                                    "aria-label": "Toggle ".concat(item.label, " submenu"),
                                                    "aria-expanded": openMobileMenu === item.label,
                                                    className: "p-1",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                                        className: "w-5 h-5 transition-transform duration-300 ".concat(openMobileMenu === item.label ? "rotate-180" : ""),
                                                        fill: "none",
                                                        stroke: "currentColor",
                                                        viewBox: "0 0 24 24",
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                            strokeLinecap: "round",
                                                            strokeLinejoin: "round",
                                                            strokeWidth: 2,
                                                            d: "M19 9l-7 7-7-7"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Navbar.jsx",
                                                            lineNumber: 872,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 865,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Navbar.jsx",
                                                    lineNumber: 858,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Navbar.jsx",
                                            lineNumber: 821,
                                            columnNumber: 19
                                        }, this),
                                        openMobileMenu === item.label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "pl-4 pt-3 flex flex-col gap-3",
                                            children: item.children.map((child)=>{
                                                if (item.label === "Our Solutions") {
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: child.href,
                                                        onClick: ()=>setIsOpen(false),
                                                        "aria-current": isSolutionChildActive(child) ? "page" : undefined,
                                                        className: "text-base font-medium transition-colors ".concat(isSolutionChildActive(child) ? "text-[#3AB257] font-bold" : "text-[#293E52]"),
                                                        children: child.title
                                                    }, child.href, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 887,
                                                        columnNumber: 29
                                                    }, this);
                                                }
                                                if (item.label === "About Us") {
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: child.href,
                                                        onClick: ()=>setIsOpen(false),
                                                        "aria-current": isPathActive(child.href) ? "page" : undefined,
                                                        className: "text-base font-medium transition-colors ".concat(isPathActive(child.href) ? "text-[#3AB257] font-bold" : "text-[#293E52]"),
                                                        children: child.title
                                                    }, child.href, false, {
                                                        fileName: "[project]/src/components/Navbar.jsx",
                                                        lineNumber: 907,
                                                        columnNumber: 29
                                                    }, this);
                                                }
                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                    href: "/investor-relations?tab=".concat(child.data_uniq_id),
                                                    onClick: ()=>setIsOpen(false),
                                                    className: "text-base font-medium transition-colors ".concat(isInvestorChildActive(child.data_uniq_id) ? "bg-gradient-to-r from-[#3AB257] to-[#329ACD] bg-clip-text text-transparent font-bold" : "text-[#293E52]"),
                                                    children: child.title
                                                }, child.data_uniq_id, false, {
                                                    fileName: "[project]/src/components/Navbar.jsx",
                                                    lineNumber: 926,
                                                    columnNumber: 27
                                                }, this);
                                            })
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/Navbar.jsx",
                                            lineNumber: 883,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, item.label, true, {
                                    fileName: "[project]/src/components/Navbar.jsx",
                                    lineNumber: 817,
                                    columnNumber: 17
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    href: item.href,
                                    onClick: ()=>setIsOpen(false),
                                    "aria-current": isActive(item.href) ? "page" : undefined,
                                    className: "border-b border-gray-200 py-4 text-lg font-semibold transition-colors ".concat(isActive(item.href) ? "text-[#3AB257]" : "text-[#293E52]"),
                                    children: item.label
                                }, item.label, false, {
                                    fileName: "[project]/src/components/Navbar.jsx",
                                    lineNumber: 944,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/components/Navbar.jsx",
                            lineNumber: 814,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Navbar.jsx",
                    lineNumber: 800,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/components/Navbar.jsx",
            lineNumber: 564,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/components/Navbar.jsx",
        lineNumber: 563,
        columnNumber: 5
    }, this);
}
_s(NavbarContent, "cj1Np6pvUGGdwiE4z/X3icy4Go4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c1 = NavbarContent;
var _c, _c1;
__turbopack_context__.k.register(_c, "Navbar");
__turbopack_context__.k.register(_c1, "NavbarContent");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Footer.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// "use client"
// import { useState, useEffect } from "react"
// import { axiosPostForm } from "@/lib/api"
// import { ArrowUp } from "lucide-react"
// export default function Footer() {
//   const [showScrollTop, setShowScrollTop] = useState(false)
//   const [email, setEmail] = useState("")
//   const [subscribed, setSubscribed] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [errorMsg, setErrorMsg] = useState("")
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 300) {
//         setShowScrollTop(true)
//       } else {
//         setShowScrollTop(false)
//       }
//     }
//     window.addEventListener("scroll", handleScroll)
//     return () => window.removeEventListener("scroll", handleScroll)
//   }, [])
//   const scrollToTop = () => {
//     window.scrollTo({
//       top: 0,
//       behavior: "smooth",
//     })
//   }
// const handleSubscription = async (e) => {
//   e.preventDefault()
//   setLoading(true)
//   setErrorMsg("")
//   setSubscribed(false)
//   try {
//     const payload = { email }
//     const response = await axiosPostForm.post(
//       "/masters/subscription/?web_sts=1",
//       JSON.stringify(payload)
//     )
//     // 🔴 IMPORTANT CHECK
//     if (response.data?.action === "success") {
//       setSubscribed(true)
//       setEmail("")
//       setTimeout(() => setSubscribed(false), 3000)
//     } else {
//       // Backend error but axios didn't throw
//       setErrorMsg(response.data?.message || "Subscription failed")
//     }
//   } catch (error) {
//     // Network / real exception
//     if (error.response?.data?.message) {
//       const msg = error.response.data.message
//       setErrorMsg(typeof msg === "object" ? Object.values(msg)[0] : msg)
//     } else {
//       setErrorMsg("Server not reachable")
//     }
//   } finally {
//     setLoading(false)
//   }
// }
//   return (
//     <footer className="relative w-full bg-white mt-48">
//       {/* Curved dark blue background */}
//       <div className="relative w-full bg-[#293E52] pb-8 ">
//         <div
//           className="absolute top-0 -left-20 h-full w-[500px] bg-no-repeat bg-left bg-contain opacity-100 hidden lg:block z-0 pointer-events-none"
//           style={{
//             backgroundImage: "url('/images/Footer-tall.gif')",
//           }}
//         ></div>
//         {/* Mobile image - visible only on mobile (< 768px) */}
//         <img
//           src="/images/Mobile-Footer.gif"
//           alt="Curved Top"
//           className="absolute top-1 left-0 w-full md:hidden -translate-y-full"
//         />
//         {/* Tablet image - visible only on tablet (768px - 1023px) */}
//         <img
//           src="/images/Tab-footer.gif"
//           alt="Curved Top"
//           className="absolute top-1 left-0 w-full hidden md:block lg:hidden -translate-y-full"
//         />
//         {/* Desktop image - visible only on desktop (1024px and above) */}
//         <img
//           src="/images/Desktop-footer1.gif"
//           alt="Curved Top"
//           className="absolute top-1 left-0 w-full hidden lg:block -translate-y-full"
//         />
//         <div className="max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-6 relative z-10">
//           {/* Main footer content */}
//           <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-8 gap-6 mb-2">
//             {/* Left Section - Logo and Social */}
//             <div className="md:col-span-2 lg:col-span-2 flex flex-col items-start lg:ml-2">
//               <div className="mb-4">
//                 {/* Logo Circle */}
//                 <div className="flex items-center ">
//                   <div className="flex items-center">
//                     <img src="/images/logow.svg" alt="Logo" className="w-50 h-50 object-contain" />
//                   </div>
//                 </div>
//               </div>
//               {/* Social Media Icons */}
//               {/* <div className="flex gap-8 ">
//                 <a href="#" className="transition-colors">
//                   <img
//                     src="/images/facebook.svg"
//                     alt="Facebook"
//                     className="w-5 h-5 hover:brightness-125 hover:scale-110 transition-transform duration-200 object-contain"
//                   />
//                 </a>
//                 <a href="#" className="transition-colors">
//                   <img
//                     src="/images/whatsapp.svg"
//                     alt="Message"
//                     className="w-5 h-5 hover:brightness-125 hover:scale-110 transition-transform duration-200"
//                   />
//                 </a>
//                 <a href="#" className="transition-colors">
//                   <img
//                     src="/images/insta.svg"
//                     alt="Instagram"
//                     className="w-5 h-5 hover:brightness-125 hover:scale-110 transition-transform duration-200"
//                   />
//                 </a>
//                 <a href="#" className="transition-colors">
//                   <img
//                     src="/images/youtube.svg"
//                     alt="YouTube"
//                     className="w-7 h-7 hover:brightness-125 hover:scale-110 transition-transform duration-200"
//                   />
//                 </a>
//               </div> */}
//             </div>
//             {/* Quick Links */}
//             <div className="md:col-span-1 lg:col-span-1">
//               <h4 className="text-white font-semibold mb-4">Quick Link</h4>
//               <ul className="space-y-2">
//                 {[
//                   { label: "Home", href: "/" },
//                   { label: "About Us", href: "/about" },
//                   { label: "Our Solutions", href: "/solutions" },
//                   { label: "Projects", href: "/projects" },
//                   { label: "IMS @ Renfra", href: "/ims@renfra" },
//                   { label: "News & Media Page", href: "/news" },
//                   { label: "Career", href: "/career" },
//                   { label: "Corporate", href: "/corporate" },
//                   { label: "Contact Us", href: "/contact" },
//                 ].map((link) => (
//                   <li key={link.label}>
//                     <a href={link.href} className="text-gray-300 hover:text-green-400 transition-colors text-sm">
//                       {link.label}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//             {/* Our Solution */}
//             <div className="md:col-span-1 lg:col-span-1">
//               <h4 className="text-white font-semibold mb-4">Our Solution</h4>
//               <ul className="space-y-2">
//                 {["Solar PV", "Wind", "Commercial & Industrial", "Energy Storage System", "Operations & Maintenance"].map(
//                   (solution) => (
//                     <li key={solution}>
//                       <a href="/solutions" className="text-gray-300 hover:text-green-400 transition-colors text-sm">
//                         {solution}
//                       </a>
//                     </li>
//                   ),
//                 )}
//               </ul>
//             </div>
//             {/* Contact Us */}
//             <div className="md:col-span-2 lg:col-span-2">
//               <h4 className="text-white font-semibold mb-4">Contact Us</h4>
//               <div className="space-y-4">
//                 {/* Head Office */}
//                 <div className="flex gap-3">
//                   <img src="/images/con-loc.png" alt="Head Office" className="w-5 h-5 mt-0.5" />
//                   <div>
//                     <p className="text-white text-sm font-medium">Head Office</p>
//                     <p className="text-gray-400 text-sm">
//                       ‌IndiQube Ocean Bay, 5th floor, A-19&20, <br />
//                       SIDCO Thiru Vi Ka Industrial Estate, Guindy, <br />
//                       Chennai – 600032, Tamil Nadu, India
//                     </p>
//                   </div>
//                 </div>
//                 {/* Call Us */}
//                 <div className="flex gap-3">
//                   <img src="/images/con-call.png" alt="Call Us" className="w-5 h-5 flex-shrink-0 mt-0.5" />
//                   <div>
//                     <p className="text-white text-sm font-medium">Call Us</p>
//                     <a href="tel:+917094488909" className="text-gray-400 text-sm ">
//                       +91 70944 88909
//                     </a>{" "}
//                   </div>
//                 </div>
//                 {/* Email Us */}
//                 <div className="flex gap-3">
//                   <img src="/images/con-mail.png" alt="Email Us" className="w-5 h-5 flex-shrink-0 mt-0.5" />
//                   <div>
//                     <p className="text-white text-sm font-medium">Email Us</p>
//                     <a href="mailto:info@renfraenergy.com" className="text-gray-400 text-sm ">
//                       info@renfraenergy.com
//                     </a>{" "}
//                   </div>
//                 </div>
//               </div>
//             </div>
//             {/* <div className="md:col-span-2 lg:col-span-2 flex flex-col justify-start">
//               <h4 className="text-white font-semibold mb-2">Stay Updated</h4>
//               <p className="text-gray-300 text-sm mb-4">Subscribe to our newsletter for latest updates and offers.</p>
//               <form onSubmit={handleSubscription} className="flex flex-col gap-3">
//                 <input
//                   type="email"
//                   placeholder="Your Email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="px-4 py-2 rounded bg-gray-200 text-gray-800 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
//                   required
//                 />
//                 <button
//                   type="submit"
//                   disabled={loading}
//                   className="px-6 py-2 w-[120px] bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors text-sm"
//                 >
//                   {subscribed ? "Subscribed!" : "Subscribe"}
//                 </button>
//                 {errorMsg && (
//                   <p className="text-red-600 text-sm mt-2">{errorMsg}</p>
//                 )}
//               </form>
//               {subscribed && <p className="text-green-400 text-xs mt-2">Thank you for subscribing!</p>}
//             </div> */}
// <div className="md:col-span-2 lg:col-span-2 flex flex-col justify-start">
//   <h4 className="text-white font-semibold mb-2">Stay Updated</h4>
//   <form onSubmit={handleSubscription} className="flex flex-col gap-3">
//     <input
//       type="email"
//       placeholder="Your Email"
//       value={email}
//       onChange={(e) => setEmail(e.target.value)}
//       className="px-4 py-2 rounded bg-gray-200 text-gray-800 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
//       required
//     />
//     <button
//       type="submit"
//       disabled={loading}
//       className="px-6 py-2 w-[120px] bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors text-sm"
//     >
//       {subscribed ? "Subscribed!" : "Subscribe"}
//     </button>
//     {/* Social Icons */}
//     <div className="flex gap-8 mt-6">
//       {/* <a href="#" className="transition-colors">
//         <img
//           src="/images/facebook.svg"
//           alt="Facebook"
//           className="w-5 h-5 hover:brightness-125 hover:scale-110 transition-transform duration-200 object-contain"
//         />
//       </a> */}
//       <a href="#" className="transition-colors">
//         <img
//           src="/images/whatsapp.svg"
//           alt="Message"
//           className="w-5 h-5 hover:brightness-125 hover:scale-110 transition-transform duration-200"
//         />
//       </a>
//       <a href="https://www.instagram.com/speedteamgroup" className="transition-colors">
//         <img
//           src="/images/insta.svg"
//           alt="Instagram"
//           className="w-5 h-5 hover:brightness-125 hover:scale-110 transition-transform duration-200"
//         />
//       </a>
//       <a href="https://youtube.com/@speedteamgroup" className="transition-colors">
//         <img
//           src="/images/youtube.svg"
//           alt="YouTube"
//           className="w-7 h-7 hover:brightness-125 hover:scale-110 transition-transform duration-200"
//         />
//       </a>
//     </div>
//     {errorMsg && (
//       <p className="text-red-600 text-sm mt-2">{errorMsg}</p>
//     )}
//   </form>
//   {subscribed && (
//     <p className="text-green-400 text-xs mt-2">
//       Thank you for subscribing!
//     </p>
//   )}
// </div>
//           </div>
//           {/* Bottom Bar */}
//           <div className="border-t border-gray-700 pt-2 flex flex-col md:flex-row justify-between items-center text-white text-sm lg:ml-2">
//             <p>© 2025 - Renfra Energy</p>
//             <div className="flex gap-4 mt-4 md:mt-0">
//               <a href="/terms&conditions" className="text-white transition-colors">
//                 Terms & Conditions
//               </a>
//               <span className="text-gray-600">|</span>
//               <a href="/privacy-policy" className="text-white transition-colors">
//                 Privacy Policy
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>
//       {/* Scroll to Top Button */}
//       {showScrollTop && (
//         <button
//           onClick={scrollToTop}
//           className="fixed bottom-6 right-6 bg-gradient-to-b from-[#329ACD] to-[#3AB257] hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-transform transform hover:scale-110 z-50"
//           aria-label="Scroll to Top"
//         >
//           <ArrowUp className="w-6 h-6" />
//         </button>
//       )}
//     </footer>
//   )
// }
__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-client] (ecmascript) <export default as ArrowUp>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function Footer() {
    _s();
    const [showScrollTop, setShowScrollTop] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [subscribed, setSubscribed] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [errorMsg, setErrorMsg] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [solutions, setSolutions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Footer.useEffect": ()=>{
            const handleScroll = {
                "Footer.useEffect.handleScroll": ()=>{
                    if (window.scrollY > 300) {
                        setShowScrollTop(true);
                    } else {
                        setShowScrollTop(false);
                    }
                }
            }["Footer.useEffect.handleScroll"];
            window.addEventListener("scroll", handleScroll);
            return ({
                "Footer.useEffect": ()=>window.removeEventListener("scroll", handleScroll)
            })["Footer.useEffect"];
        }
    }["Footer.useEffect"], []);
    /* ---------------- Fetch Solutions (Same as Navbar) ---------------- */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Footer.useEffect": ()=>{
            const fetchSolutions = {
                "Footer.useEffect.fetchSolutions": async ()=>{
                    try {
                        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosGet"].get("masters/solutions/get/?web_sts=1&active_status=1&order_type=asc&order_field=created_date");
                        setSolutions((response.data.data || []).filter({
                            "Footer.useEffect.fetchSolutions": (item)=>{
                                var _item_title, _item_title1, _item_title2, _item_title3;
                                return !((_item_title = item.title) === null || _item_title === void 0 ? void 0 : _item_title.toLowerCase().includes("operations")) && !((_item_title1 = item.title) === null || _item_title1 === void 0 ? void 0 : _item_title1.toLowerCase().includes("maintenance")) && !((_item_title2 = item.title) === null || _item_title2 === void 0 ? void 0 : _item_title2.toLowerCase().includes("o&m")) && !((_item_title3 = item.title) === null || _item_title3 === void 0 ? void 0 : _item_title3.toLowerCase().includes("o & m"));
                            }
                        }["Footer.useEffect.fetchSolutions"]));
                    } catch (error) {
                        console.error("Footer Solutions Error:", error);
                    }
                }
            }["Footer.useEffect.fetchSolutions"];
            fetchSolutions();
        }
    }["Footer.useEffect"], []);
    const handleSubscription = async (e)=>{
        e.preventDefault();
        setLoading(true);
        setErrorMsg("");
        setSubscribed(false);
        try {
            var _response_data;
            const payload = {
                email
            };
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosPostForm"].post("/masters/subscription/?web_sts=1", JSON.stringify(payload));
            // 🔴 IMPORTANT CHECK
            if (((_response_data = response.data) === null || _response_data === void 0 ? void 0 : _response_data.action) === "success") {
                setSubscribed(true);
                setEmail("");
                setTimeout(()=>setSubscribed(false), 3000);
            } else {
                var _response_data1;
                // Backend error but axios didn't throw
                setErrorMsg(((_response_data1 = response.data) === null || _response_data1 === void 0 ? void 0 : _response_data1.message) || "Subscription failed");
            }
        } catch (error) {
            var _error_response_data, _error_response;
            // Network / real exception
            if ((_error_response = error.response) === null || _error_response === void 0 ? void 0 : (_error_response_data = _error_response.data) === null || _error_response_data === void 0 ? void 0 : _error_response_data.message) {
                const msg = error.response.data.message;
                setErrorMsg(typeof msg === "object" ? Object.values(msg)[0] : msg);
            } else {
                setErrorMsg("Server not reachable");
            }
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: "relative w-full bg-white mt-48",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative w-full bg-[#293E52] pb-8 ",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-0 -left-20 h-full w-[500px] bg-no-repeat bg-left bg-contain opacity-100 hidden lg:block z-0 pointer-events-none",
                        style: {
                            backgroundImage: "url('/images/Footer-tall.gif')"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/components/Footer.jsx",
                        lineNumber: 453,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/images/Mobile-Footer.gif",
                        alt: "Curved Top",
                        className: "absolute top-1 left-0 w-full md:hidden -translate-y-full"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Footer.jsx",
                        lineNumber: 461,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/images/Tab-footer.gif",
                        alt: "Curved Top",
                        className: "absolute top-1 left-0 w-full hidden md:block lg:hidden -translate-y-full"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Footer.jsx",
                        lineNumber: 468,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                        src: "/images/Desktop-footer1.gif",
                        alt: "Curved Top",
                        className: "absolute top-1 left-0 w-full hidden lg:block -translate-y-full"
                    }, void 0, false, {
                        fileName: "[project]/src/components/Footer.jsx",
                        lineNumber: 475,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-6 relative z-10",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-8 gap-6 mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "md:col-span-2 lg:col-span-2 flex flex-col items-start lg:ml-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mb-4 flex w-full flex-wrap items-center justify-center gap-3 lg:justify-center xl:justify-start",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: "/images/logow.svg",
                                                    alt: "Renfra Energy",
                                                    className: "h-40 w-40 object-contain"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.jsx",
                                                    lineNumber: 487,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.jsx",
                                                    lineNumber: 491,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.jsx",
                                                    lineNumber: 491,
                                                    columnNumber: 24
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: "/images/Certification-Badge_.png.webp",
                                                    alt: "Great Place to Work Certified, India, April 2026–April 2027",
                                                    className: "h-36 w-20 shrink-0 object-contain",
                                                    loading: "lazy"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Footer.jsx",
                                                    lineNumber: 492,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Footer.jsx",
                                            lineNumber: 486,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Footer.jsx",
                                        lineNumber: 485,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "md:col-span-1 lg:col-span-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-white font-semibold mb-4",
                                                children: "Quick Link"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 535,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-2",
                                                children: [
                                                    {
                                                        label: "Home",
                                                        href: "/"
                                                    },
                                                    {
                                                        label: "About Us",
                                                        href: "/about"
                                                    },
                                                    {
                                                        label: "Our Solutions",
                                                        href: "/solutions"
                                                    },
                                                    {
                                                        label: "Projects",
                                                        href: "/projects"
                                                    },
                                                    {
                                                        label: "O & M",
                                                        href: "/operations-maintenance"
                                                    },
                                                    {
                                                        label: "IMS @ Renfra",
                                                        href: "/ims@renfra"
                                                    },
                                                    {
                                                        label: "News & Media Page",
                                                        href: "/news"
                                                    },
                                                    {
                                                        label: "Career",
                                                        href: "/career"
                                                    },
                                                    {
                                                        label: "Investor Relations",
                                                        href: "/investor-relations?tab=drhp"
                                                    },
                                                    {
                                                        label: "Contact Us",
                                                        href: "/contact"
                                                    }
                                                ].map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                            href: link.href,
                                                            className: "text-gray-300 hover:text-green-400 transition-colors text-sm",
                                                            children: link.label
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Footer.jsx",
                                                            lineNumber: 550,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, link.label, false, {
                                                        fileName: "[project]/src/components/Footer.jsx",
                                                        lineNumber: 549,
                                                        columnNumber: 19
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 536,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.jsx",
                                        lineNumber: 534,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "md:col-span-1 lg:col-span-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-white font-semibold mb-4",
                                                children: "Our Solution"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 560,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                className: "space-y-2",
                                                children: [
                                                    solutions.length > 0 ? solutions.map((solution)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: "/solutions-details/?id=".concat(solution.data_uniq_id),
                                                                className: "text-gray-300 hover:text-green-400 transition-colors text-sm",
                                                                children: solution.title
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                lineNumber: 565,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, solution.data_uniq_id, false, {
                                                            fileName: "[project]/src/components/Footer.jsx",
                                                            lineNumber: 564,
                                                            columnNumber: 21
                                                        }, this)) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        className: "text-gray-400 text-sm",
                                                        children: "Loading solutions..."
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Footer.jsx",
                                                        lineNumber: 574,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                            href: "/bess-solar-tracking",
                                                            className: "text-gray-300 hover:text-green-400 transition-colors text-sm",
                                                            children: "BESS Solar Tracking"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/Footer.jsx",
                                                            lineNumber: 577,
                                                            columnNumber: 19
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Footer.jsx",
                                                        lineNumber: 576,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 561,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.jsx",
                                        lineNumber: 559,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "md:col-span-2 lg:col-span-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-white font-semibold mb-4",
                                                children: "Contact Us"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 589,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: "/images/con-loc.png",
                                                                alt: "Head Office",
                                                                className: "w-5 h-5 mt-0.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                lineNumber: 593,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-white text-sm font-medium",
                                                                        children: "Head Office"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Footer.jsx",
                                                                        lineNumber: 595,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-gray-400 text-sm",
                                                                        children: [
                                                                            "‌IndiQube Ocean Bay, 5th floor, A-19&20, ",
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                                lineNumber: 597,
                                                                                columnNumber: 64
                                                                            }, this),
                                                                            "SIDCO Thiru Vi Ka Industrial Estate, Guindy, ",
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                                lineNumber: 598,
                                                                                columnNumber: 68
                                                                            }, this),
                                                                            "Chennai – 600032, Tamil Nadu, India"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/components/Footer.jsx",
                                                                        lineNumber: 596,
                                                                        columnNumber: 21
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                lineNumber: 594,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Footer.jsx",
                                                        lineNumber: 592,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: "/images/con-call.png",
                                                                alt: "Call Us",
                                                                className: "w-5 h-5 flex-shrink-0 mt-0.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                lineNumber: 606,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-white text-sm font-medium",
                                                                        children: "Call Us"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Footer.jsx",
                                                                        lineNumber: 608,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                        href: "tel:+917094488909",
                                                                        className: "text-gray-400 text-sm ",
                                                                        children: "Project Enquiries : +91 70944 88909"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Footer.jsx",
                                                                        lineNumber: 609,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    " ",
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                        fileName: "[project]/src/components/Footer.jsx",
                                                                        lineNumber: 611,
                                                                        columnNumber: 31
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                        href: "tel:+919965515120",
                                                                        className: "text-gray-400 text-sm ",
                                                                        children: "Career Enquiries : +91 99655 15120"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Footer.jsx",
                                                                        lineNumber: 612,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    " "
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                lineNumber: 607,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Footer.jsx",
                                                        lineNumber: 605,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: "/images/con-mail.png",
                                                                alt: "Email Us",
                                                                className: "w-5 h-5 flex-shrink-0 mt-0.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                lineNumber: 620,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-white text-sm font-medium",
                                                                        children: "Email Us"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Footer.jsx",
                                                                        lineNumber: 622,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                        href: "mailto:info@renfraenergy.com",
                                                                        className: "text-gray-400 text-sm ",
                                                                        children: "Project Enquiries : info@renfraenergy.com"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Footer.jsx",
                                                                        lineNumber: 623,
                                                                        columnNumber: 21
                                                                    }, this),
                                                                    " ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                                                        fileName: "[project]/src/components/Footer.jsx",
                                                                        lineNumber: 625,
                                                                        columnNumber: 30
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                        href: "mailto:careers@renfraenergy.com",
                                                                        className: "text-gray-400 text-sm ",
                                                                        children: "Career Enquiries : careers@renfraenergy.com"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/components/Footer.jsx",
                                                                        lineNumber: 626,
                                                                        columnNumber: 23
                                                                    }, this),
                                                                    " "
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                lineNumber: 621,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Footer.jsx",
                                                        lineNumber: 619,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 590,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.jsx",
                                        lineNumber: 588,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "md:col-span-2 lg:col-span-2 flex flex-col justify-start",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                className: "text-white font-semibold mb-2",
                                                children: "Stay Updated"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 636,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                onSubmit: handleSubscription,
                                                className: "flex flex-col gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "email",
                                                        placeholder: "Your Email",
                                                        value: email,
                                                        onChange: (e)=>setEmail(e.target.value),
                                                        className: "px-4 py-2 rounded bg-gray-200 text-gray-800 placeholder-gray-500 text-sm focus:outline-none focus:ring-2 focus:ring-green-400",
                                                        required: true
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Footer.jsx",
                                                        lineNumber: 639,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "submit",
                                                        disabled: loading,
                                                        className: "px-6 py-2 w-[120px] bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors text-sm",
                                                        children: subscribed ? "Subscribed!" : "Subscribe"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Footer.jsx",
                                                        lineNumber: 648,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex gap-8 mt-6",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: "https://wa.me/917094488909",
                                                                target: "_blank",
                                                                rel: "noopener noreferrer",
                                                                className: "transition-colors",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: "/images/whatsapp.svg",
                                                                    alt: "WhatsApp",
                                                                    className: "w-5 h-5 hover:brightness-125 hover:scale-110 transition-transform duration-200"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Footer.jsx",
                                                                    lineNumber: 672,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                lineNumber: 666,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: "https://www.instagram.com/speedteamgroup",
                                                                className: "transition-colors",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: "/images/insta.svg",
                                                                    alt: "Instagram",
                                                                    className: "w-5 h-5 hover:brightness-125 hover:scale-110 transition-transform duration-200"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Footer.jsx",
                                                                    lineNumber: 680,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                lineNumber: 679,
                                                                columnNumber: 19
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                                href: "https://youtube.com/@speedteamgroup",
                                                                className: "transition-colors",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                    src: "/images/youtube.svg",
                                                                    alt: "YouTube",
                                                                    className: "w-7 h-7 hover:brightness-125 hover:scale-110 transition-transform duration-200"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/components/Footer.jsx",
                                                                    lineNumber: 688,
                                                                    columnNumber: 21
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/components/Footer.jsx",
                                                                lineNumber: 687,
                                                                columnNumber: 19
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/components/Footer.jsx",
                                                        lineNumber: 657,
                                                        columnNumber: 17
                                                    }, this),
                                                    errorMsg && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-red-600 text-sm mt-2",
                                                        children: errorMsg
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/components/Footer.jsx",
                                                        lineNumber: 697,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 638,
                                                columnNumber: 15
                                            }, this),
                                            subscribed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-green-400 text-xs mt-2",
                                                children: "Thank you for subscribing!"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 702,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.jsx",
                                        lineNumber: 635,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer.jsx",
                                lineNumber: 483,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border-t border-gray-700 pt-2 flex flex-col md:flex-row justify-between items-center text-white text-sm lg:ml-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            "© ",
                                            new Date().getFullYear(),
                                            " - Renfra Energy India Limited"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.jsx",
                                        lineNumber: 715,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex gap-4 mt-4 md:mt-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "/terms&conditions",
                                                className: "text-white transition-colors",
                                                children: "Terms & Conditions"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 717,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "text-gray-600",
                                                children: "|"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 720,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                                href: "/privacy-policy",
                                                className: "text-white transition-colors",
                                                children: "Privacy Policy"
                                            }, void 0, false, {
                                                fileName: "[project]/src/components/Footer.jsx",
                                                lineNumber: 721,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/components/Footer.jsx",
                                        lineNumber: 716,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/components/Footer.jsx",
                                lineNumber: 714,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/Footer.jsx",
                        lineNumber: 481,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/Footer.jsx",
                lineNumber: 452,
                columnNumber: 7
            }, this),
            showScrollTop && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: scrollToTop,
                className: "fixed bottom-6 right-6 bg-gradient-to-b from-[#329ACD] to-[#3AB257] hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-transform transform hover:scale-110 z-50",
                "aria-label": "Scroll to Top",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
                    className: "w-6 h-6"
                }, void 0, false, {
                    fileName: "[project]/src/components/Footer.jsx",
                    lineNumber: 736,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Footer.jsx",
                lineNumber: 731,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Footer.jsx",
        lineNumber: 450,
        columnNumber: 5
    }, this);
    //TURBOPACK unreachable
    ;
    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}
_s(Footer, "f3bVJmPEkm1y3yv7Uw5Jtxs/nlU=");
_c = Footer;
var _c;
__turbopack_context__.k.register(_c, "Footer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/DisableRightClick.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>DisableRightClick
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function DisableRightClick() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DisableRightClick.useEffect": ()=>{
            const handleContextMenu = {
                "DisableRightClick.useEffect.handleContextMenu": (e)=>{
                    e.preventDefault();
                }
            }["DisableRightClick.useEffect.handleContextMenu"];
            const handleKeyDown = {
                "DisableRightClick.useEffect.handleKeyDown": (e)=>{
                    if (e.key === "F12" || e.ctrlKey && e.shiftKey && [
                        "I",
                        "J",
                        "C"
                    ].includes(e.key) || e.ctrlKey && [
                        "U",
                        "C",
                        "V",
                        "X",
                        "A"
                    ].includes(e.key)) {
                        e.preventDefault();
                    }
                }
            }["DisableRightClick.useEffect.handleKeyDown"];
            const handleCopy = {
                "DisableRightClick.useEffect.handleCopy": (e)=>e.preventDefault()
            }["DisableRightClick.useEffect.handleCopy"];
            const handleCut = {
                "DisableRightClick.useEffect.handleCut": (e)=>e.preventDefault()
            }["DisableRightClick.useEffect.handleCut"];
            const handlePaste = {
                "DisableRightClick.useEffect.handlePaste": (e)=>e.preventDefault()
            }["DisableRightClick.useEffect.handlePaste"];
            const handleSelectStart = {
                "DisableRightClick.useEffect.handleSelectStart": (e)=>e.preventDefault()
            }["DisableRightClick.useEffect.handleSelectStart"];
            document.addEventListener("contextmenu", handleContextMenu);
            document.addEventListener("keydown", handleKeyDown);
            document.addEventListener("copy", handleCopy);
            document.addEventListener("cut", handleCut);
            document.addEventListener("paste", handlePaste);
            document.addEventListener("selectstart", handleSelectStart);
            return ({
                "DisableRightClick.useEffect": ()=>{
                    document.removeEventListener("contextmenu", handleContextMenu);
                    document.removeEventListener("keydown", handleKeyDown);
                    document.removeEventListener("copy", handleCopy);
                    document.removeEventListener("cut", handleCut);
                    document.removeEventListener("paste", handlePaste);
                    document.removeEventListener("selectstart", handleSelectStart);
                }
            })["DisableRightClick.useEffect"];
        }
    }["DisableRightClick.useEffect"], []);
    return null;
}
_s(DisableRightClick, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = DisableRightClick;
var _c;
__turbopack_context__.k.register(_c, "DisableRightClick");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_d26c8793._.js.map