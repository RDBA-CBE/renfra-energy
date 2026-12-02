(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/ProjectsSlider.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ProjectsSlider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-left.js [app-client] (ecmascript) <export default as ChevronLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-client] (ecmascript) <export default as ChevronRight>");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function ProjectsSlider(param) {
    let { projects } = param;
    _s();
    const [currentIndex, setCurrentIndex] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const itemsPerPage = 3;
    const totalPages = Math.ceil(projects.length / itemsPerPage);
    const nextSlide = ()=>{
        setCurrentIndex((prev)=>(prev + 1) % totalPages);
    };
    const prevSlide = ()=>{
        setCurrentIndex((prev)=>(prev - 1 + totalPages) % totalPages);
    };
    // Create chunks of 3 items per slide
    const slides = Array.from({
        length: totalPages
    }, (_, i)=>projects.slice(i * itemsPerPage, i * itemsPerPage + itemsPerPage));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex transition-transform duration-700 ease-in-out",
                style: {
                    transform: "translateX(-".concat(currentIndex * 100, "%)")
                },
                children: slides.map((slide, slideIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "min-w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
                        children: slide.map((project, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "group bg-white rounded-lg overflow-hidden shadow-md    transition-all duration-500 ease-out   hover:-translate-y-2 hover:shadow-xl",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative h-48 w-full",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            src: project.image,
                                            alt: project.title,
                                            fill: true,
                                            className: "object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        }, void 0, false, {
                                            fileName: "[project]/src/components/ProjectsSlider.jsx",
                                            lineNumber: 51,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProjectsSlider.jsx",
                                        lineNumber: 50,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: "/projects",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "p-5 transition-transform duration-500 ease-out group-hover:-translate-y-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "text-lg font-semibold text-[#293E52] mb-2",
                                                    children: project.title
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/ProjectsSlider.jsx",
                                                    lineNumber: 61,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-gray-600 mb-1",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-medium",
                                                            children: "Location:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ProjectsSlider.jsx",
                                                            lineNumber: 65,
                                                            columnNumber: 21
                                                        }, this),
                                                        " ",
                                                        project.location
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ProjectsSlider.jsx",
                                                    lineNumber: 64,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-gray-600",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-medium",
                                                            children: "Capacity:"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/components/ProjectsSlider.jsx",
                                                            lineNumber: 69,
                                                            columnNumber: 21
                                                        }, this),
                                                        " ",
                                                        project.capacity
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/components/ProjectsSlider.jsx",
                                                    lineNumber: 68,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/ProjectsSlider.jsx",
                                            lineNumber: 60,
                                            columnNumber: 1
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/ProjectsSlider.jsx",
                                        lineNumber: 59,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, i, true, {
                                fileName: "[project]/src/components/ProjectsSlider.jsx",
                                lineNumber: 43,
                                columnNumber: 13
                            }, this))
                    }, slideIndex, false, {
                        fileName: "[project]/src/components/ProjectsSlider.jsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/components/ProjectsSlider.jsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            totalPages > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-center gap-4 mt-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: prevSlide,
                        className: "p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors",
                        "aria-label": "Previous projects",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronLeft$3e$__["ChevronLeft"], {
                            className: "w-6 h-6 text-[#293E52]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProjectsSlider.jsx",
                            lineNumber: 88,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProjectsSlider.jsx",
                        lineNumber: 83,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex gap-2",
                        children: Array.from({
                            length: totalPages
                        }).map((_, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setCurrentIndex(index),
                                className: "w-2 h-2 rounded-full transition-all ".concat(index === currentIndex ? "bg-[#3CA948] w-8" : "bg-gray-300 hover:bg-gray-400"),
                                "aria-label": "Go to page ".concat(index + 1)
                            }, index, false, {
                                fileName: "[project]/src/components/ProjectsSlider.jsx",
                                lineNumber: 93,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProjectsSlider.jsx",
                        lineNumber: 91,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: nextSlide,
                        className: "p-2 rounded-full bg-white shadow-md hover:bg-gray-100 transition-colors",
                        "aria-label": "Next projects",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                            className: "w-6 h-6 text-[#293E52]"
                        }, void 0, false, {
                            fileName: "[project]/src/components/ProjectsSlider.jsx",
                            lineNumber: 111,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/components/ProjectsSlider.jsx",
                        lineNumber: 106,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/ProjectsSlider.jsx",
                lineNumber: 82,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/ProjectsSlider.jsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
_s(ProjectsSlider, "tusBbsahUVevXfyh6oH5R6YDC9Q=");
_c = ProjectsSlider;
var _c;
__turbopack_context__.k.register(_c, "ProjectsSlider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/Inner-bannersol.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>InnerBanner
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevrons$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronsLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/chevrons-left.js [app-client] (ecmascript) <export default as ChevronsLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function InnerBanner(param) {
    let { title, bgImage } = param;
    _s();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [menuItems, setMenuItems] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [activeTab, setActiveTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    const [tabsData, setTabsData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const currentTab = tabsData[activeTab]; // ✅ correct
    const menusItems = [
        {
            image: "/images/con-call.png",
            label: "Call",
            delay: 0,
            link: "tel:+917094488909"
        },
        {
            image: "/images/mail1.svg",
            label: "Email",
            delay: 50,
            link: "mailto:info@renfraenergy.com"
        },
        {
            image: "/images/whatsapp1.png",
            label: "WhatsApp",
            delay: 150,
            link: "https://wa.me/917094488909"
        },
        {
            image: "/images/new-down.svg",
            label: "Download",
            delay: 100,
            link: "/news"
        }
    ];
    const fetchContentData = async (uniqId)=>{
        if (!uniqId) return;
        setLoading(true);
        try {
            var _response_data_data_, _response_data_data;
            const response = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosGet"].get("masters/solutions/content/get/?solution_id=".concat(uniqId, "&web_sts=1"));
            const contentObj = (_response_data_data = response.data.data) === null || _response_data_data === void 0 ? void 0 : (_response_data_data_ = _response_data_data[0]) === null || _response_data_data_ === void 0 ? void 0 : _response_data_data_.data;
            setMenuItems(contentObj || null);
        } catch (err) {
            console.error("Content Error:", err);
            setMenuItems(null);
        } finally{
            setLoading(false);
        }
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InnerBanner.useEffect": ()=>{
            if (currentTab === null || currentTab === void 0 ? void 0 : currentTab.data_uniq_id) {
                fetchContentData(currentTab.data_uniq_id);
            }
        }
    }["InnerBanner.useEffect"], [
        activeTab
    ]);
    const toggleMenu = ()=>{
        setIsOpen(!isOpen);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: "relative w-full h-[150px] md:h-[250px] lg:h-[360px] flex items-center",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-cover bg-center",
                style: {
                    backgroundImage: "url(".concat(bgImage, ")")
                }
            }, void 0, false, {
                fileName: "[project]/src/components/Inner-bannersol.jsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-b from-transparent to-[#193F3D]"
            }, void 0, false, {
                fileName: "[project]/src/components/Inner-bannersol.jsx",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 max-w-[85rem] 2xl:max-w-[90rem] mx-auto w-full px-6 md:px-10",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-white space-y-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: "text-3xl md:text-5xl font-normal",
                            children: title || "Page Title"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Inner-bannersol.jsx",
                            lineNumber: 64,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-[85rem] 2xl:max-w-[90rem] h-[1px] bg-white/70"
                        }, void 0, false, {
                            fileName: "[project]/src/components/Inner-bannersol.jsx",
                            lineNumber: 67,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "text-sm md:text-base text-gray-200",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/",
                                    className: "text-white font-bold hover:underline",
                                    children: "Home"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mx-2 text-white",
                                    children: "›"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                                    lineNumber: 74,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: "/solutions",
                                    className: "text-white font-bold hover:underline",
                                    children: "Solutions"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "mx-2 text-white",
                                    children: "›"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                                    lineNumber: 78,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[#1dec50]",
                                    children: title || "Page"
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                                    lineNumber: 79,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Inner-bannersol.jsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                    lineNumber: 62,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Inner-bannersol.jsx",
                lineNumber: 61,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed -right-2 top-2/4 -translate-y-1/2 md:-right-2 lg:-right-0 z-20",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative flex flex-row items-center gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-col items-end gap-1",
                            children: menusItems.map((item, index)=>{
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "transition-all duration-500 ease-out ".concat(isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16 pointer-events-none"),
                                    style: {
                                        transitionDelay: isOpen ? "".concat(item.delay, "ms") : "0ms"
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                        href: item.link,
                                        target: "_blank",
                                        rel: "noopener noreferrer",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            className: "group relative w-12 h-12 md:w-12 md:h-12 bg-white rounded-full hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center",
                                            "aria-label": item.label,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                    src: item.image,
                                                    alt: item.label,
                                                    className: "w-6 h-6 object-contain transition-transform duration-300 group-hover:scale-110"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                                                    lineNumber: 104,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "absolute right-full mr-3 px-3 py-1.5 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none",
                                                    children: item.label
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                                                    lineNumber: 109,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/Inner-bannersol.jsx",
                                            lineNumber: 100,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/Inner-bannersol.jsx",
                                        lineNumber: 99,
                                        columnNumber: 19
                                    }, this)
                                }, index, false, {
                                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                                    lineNumber: 90,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/src/components/Inner-bannersol.jsx",
                            lineNumber: 87,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: toggleMenu,
                            className: "relative w-10 h-16 lg:w-8 lg:h-24 bg-gradient-to-r from-[#329ACD] to-[#3AB257] rounded-none transition-all duration-300 flex items-center justify-center z-10",
                            "aria-label": isOpen ? "Close menu" : "Open menu",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevrons$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronsLeft$3e$__["ChevronsLeft"], {
                                    className: "w-6 h-6 md:w-7 md:h-7 text-white transition-transform duration-500 ease-out ".concat(isOpen ? "rotate-180" : "rotate-0")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                                    lineNumber: 125,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 rounded-full bg-white transition-all duration-700 ".concat(isOpen ? "scale-150 opacity-0" : "scale-0 opacity-30")
                                }, void 0, false, {
                                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                                    lineNumber: 130,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/components/Inner-bannersol.jsx",
                            lineNumber: 120,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/components/Inner-bannersol.jsx",
                    lineNumber: 85,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/components/Inner-bannersol.jsx",
                lineNumber: 84,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/Inner-bannersol.jsx",
        lineNumber: 50,
        columnNumber: 5
    }, this);
}
_s(InnerBanner, "rZrvJgfZGKfH7QCk6iI2RlcdFUI=");
_c = InnerBanner;
var _c;
__turbopack_context__.k.register(_c, "InnerBanner");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/app/solutions-details/page.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SolutionInnerPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/image.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/zap.js [app-client] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/external-link.js [app-client] (ecmascript) <export default as ExternalLink>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ProjectsSlider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/ProjectsSlider.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/api.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Inner$2d$bannersol$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/Inner-bannersol.jsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
// ==========================================
// 1. ICONS FOR SOLUTION FEATURES
// ==========================================
function SolarGridIcon(param) {
    let { className = "w-6 h-6 text-[#3CA948]" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "4",
                r: "1.5"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 28,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 1v1M7.8 2.8l.7.7M16.2 2.8l-.7.7M5.5 5.5l.8.4M18.5 5.5l-.8.4"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M3.5 14.5l3-6.5h11l3 6.5H3.5z"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M9 8l-1.5 6.5M15 8l1.5 6.5M5 11.2h14"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 32,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 14.5v5.5M8.5 20h7"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 34,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/solutions-details/page.js",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_c = SolarGridIcon;
function WindTurbineIcon(param) {
    let { className = "w-6 h-6 text-[#3CA948]" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 12v9M9.5 21h5"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "12",
                r: "2"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 51,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12 10C12 5 15 2 15 2C15 2 13 6 12 10z"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M10.2 13C6 14.5 3 13 3 13C3 13 7 12 10.2 13z"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 53,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M13.8 13C17 16 18 19 18 19C18 19 16 16 13.8 13z"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 54,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/solutions-details/page.js",
        lineNumber: 41,
        columnNumber: 5
    }, this);
}
_c1 = WindTurbineIcon;
function BatteryStorageIcon(param) {
    let { className = "w-6 h-6 text-[#3CA948]" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "2",
                y: "7",
                width: "16",
                height: "12",
                rx: "2"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 70,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M6 11v4M10 11v4M14 11v4"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 71,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M20 10v6"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 72,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/solutions-details/page.js",
        lineNumber: 61,
        columnNumber: 5
    }, this);
}
_c2 = BatteryStorageIcon;
function MaintenanceWrenchIcon(param) {
    let { className = "w-6 h-6 text-[#3CA948]" } = param;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round",
        className: className,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
        }, void 0, false, {
            fileName: "[project]/src/app/solutions-details/page.js",
            lineNumber: 88,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/solutions-details/page.js",
        lineNumber: 79,
        columnNumber: 5
    }, this);
}
_c3 = MaintenanceWrenchIcon;
// ==========================================
// 2. STATIC RICH DATA DICTIONARY
// ==========================================
const SOLUTIONS_DATA = {
    solar: {
        key: "solar",
        title: "Solar",
        showManufacturing: true,
        manufacturingTitle: "State-of-the-art Solar PV Panels Manufacturing",
        manufacturingDescription: "Our planned state-of-the-art PV manufacturing unit is poised to support the ever-increasing demand of solar panels with cutting-edge technology and sustainable production processes. We are committed to delivering high-efficiency, durable solar panels that meet global quality standards while contributing to a greener future.",
        manufacturingImage: "/images/factory.jpg",
        headline: "As the leading player in PV solar greenfield project solutions, we have helped numerous clients to harness the power of the Sun!",
        description: "We offer end-to-end solutions for Ground-mounted and Rooftop solar projects depending on the energy requirements for your businesses. Renfra Energy brings several decades of experience delivering high-quality solar solutions that are tailored to the specific requirements of our clients. Our proven track record and commitment to customer satisfaction sets us apart from our peers.",
        introLines: [
            "We determine your business's energy needs, then prioritize the panel efficiency, durability, and cost-effectiveness and warranties to maximize output and lifespan. High quality accessories and electrical equipment on both the DC and AC sides, ensuring longer efficiency and effectiveness. Renfra Energy develops, designs, engineers, procures, constructs and maintains captive scale greenfield solar farm projects across India."
        ],
        heroImage: "/images/sol-inner.png",
        bannerImage: "/images/sol-inner.png",
        twoColumnTitle: "We offer our C&I customers end to end solutions",
        stats: [
            {
                icon: "zap",
                label: "Ongoing Projects",
                number: "12",
                subtext: "Projects in progress",
                link: "/projects?status=ongoing"
            },
            {
                icon: "solar",
                label: "Installed Projects",
                number: "48",
                subtext: "Projects completed",
                link: "/projects?status=completed"
            }
        ],
        features: [
            "Grid connectivity & load and Power evacuation activities",
            "Feasibility Study & Site Assessments",
            "Environmental Impact Assessments",
            "Land Acquisition",
            "Infrastructure development",
            "Design & Engineering",
            "Procurement",
            "Construction & Installation",
            "Permitting, Approvals and Liaison",
            "Commissioning",
            "Grid Integration",
            "Power evacuation"
        ],
        twoColumnFeatures: [
            "Grid capacity allocation and Power evacuation activities",
            "Feasibility Study & Site Assessment",
            "Environmental Impact Assessment",
            "Land Acquisition",
            "Infrastructure development",
            "Design & Engineering",
            "Procurement",
            "Construction & Installation",
            "Permitting, Approvals and Liaison",
            "Commissioning",
            "Grid Integration",
            "Power evacuation",
            "Maintenance"
        ],
        twoColumnStats: [
            {
                icon: "/images/s1.png",
                number: "500MW",
                label: "Ongoing Projects"
            },
            {
                icon: "/images/s2.png",
                number: "650 MW",
                label: "Installed Capacity"
            }
        ],
        centerParagraph: "100MW Solar PV project construction and connected to grid in record breaking 90 days",
        videoUrl: "#",
        projects: [
            {
                image: "/images/about.png",
                title: "500MW Solar Farm",
                location: "Rajasthan, India",
                capacity: "500 MW"
            },
            {
                image: "/images/about.png",
                title: "Commercial Rooftop Installation",
                location: "Mumbai, India",
                capacity: "50 MW"
            },
            {
                image: "/images/about.png",
                title: "Industrial Solar Plant",
                location: "Gujarat, India",
                capacity: "200 MW"
            }
        ]
    },
    wind: {
        key: "wind",
        title: "Wind",
        intro: "In a short span of time, Renfra Energy has been successful in delivering 100MW of wind energy power projects and has close to 500MW of ongoing projects in the wind sector.",
        // introLines: [
        //   "In a short span of time, Renfra Energy has been successful in delivering 100MW of wind energy power projects and has close to 500MW of ongoing projects in the wind sector. We have been successfully assisting companies in reducing their reliability on conventional power and building dependable energy by developing and constructing wind farms.  When commercial & industrial establishments face excessive energy requirements for their operations, a wind farm development is more economical and efficient than a solar farm. ",
        // ],
        description: "In a short span of time, Renfra Energy has been successful in delivering 100MW of wind energy power projects and has close to 500MW of ongoing projects in the wind sector. We have been successfully assisting companies in reducing their reliability on conventional power and building dependable energy by developing and constructing wind farms. When commercial & industrial establishments face excessive energy requirements for their operations, a wind farm development is more economical and efficient than a solar farm.",
        heroImage: "/images/wind-banner.svg",
        bannerImage: "/images/sol-inner.png",
        twoColumnTitle: "We offer our C&I customers end to end solutions",
        stats: [
            {
                icon: "zap",
                label: "Ongoing Projects",
                number: "480 MW",
                subtext: "Projects in progress",
                link: "/projects?status=ongoing"
            },
            {
                icon: "wind",
                label: "Installed Capacity",
                number: "99 MW",
                subtext: "Projects completed",
                link: "/projects?status=completed"
            }
        ],
        features: [
            "Grid capacity allocation and Power evacuation activities",
            "Feasibility Study & Site Assessment",
            "Environmental Impact Assessment",
            "Land Acquisition & RoW",
            "Infrastructure development",
            "Design & Engineering",
            "Procurement & Supply Chain",
            "Construction & Installation",
            "Permitting, Approvals and Liaison",
            "Commissioning",
            "Grid Integration",
            "Comprehensive Maintenance"
        ],
        twoColumnFeatures: [
            "Grid capacity allocation and Power evacuation activities",
            "Feasibility Study & Site Assessment",
            "Environmental Impact Assessment",
            "Land Acquisition",
            "Infrastructure development",
            "Design & Engineering",
            "Procurement",
            "Construction & Installation",
            "Permitting, Approvals and Liaison",
            "Commissioning",
            "Grid Integration",
            "Maintenance"
        ],
        twoColumnStats: [
            {
                icon: "/images/s1.png",
                number: "480MW",
                label: "Ongoing Projects"
            },
            {
                icon: "/images/s2.png",
                number: "99MW",
                label: "Installed Capacity"
            }
        ],
        centerParagraph: "Renfra Energy develops, designs, engineers, procures, constructs and maintains wind farms for its clients across India.",
        videoUrl: "#",
        projects: [
            {
                image: "/images/about.png",
                title: "99MW Wind Farm",
                location: "Tamil Nadu, India",
                capacity: "99 MW"
            },
            {
                image: "/images/about.png",
                title: "Offshore Wind Development",
                location: "Gujarat Coast, India",
                capacity: "150 MW"
            },
            {
                image: "/images/about.png",
                title: "Hybrid Wind-Solar Plant",
                location: "Rajasthan, India",
                capacity: "250 MW"
            }
        ]
    },
    storage: {
        key: "storage",
        title: "Battery Energy Storage System",
        intro: "As a provider of end-to-end energy solutions, Renfra Energy manufactures and builds Energy Storage Systems for our clients, enabling a more efficient, reliable and sustainable power supply to their facilities.",
        introLines: [
            "BESS mitigates this cost, thus not only reducing charges for unused/banked power but also optimizing the generation from the plants.Further in areas where there are frequent grid blackouts or maintenance shutdowns, having a BESS solution will ensure smooth and consistent power supply to your facility.Renfra Energy acts as a one stop solution provider to implement the BESS solution in your facility since both the DC and the AC side are handled by our professional team."
        ],
        showManufacturing: true,
        manufacturingTitle: "State-of-the-art BESS Manufacturing",
        manufacturingDescription: "With various technical collaborations signed, Renfra Energy manufactures Battery Energy Storage Systems (BESS) with advanced DC coupling technology, ensuring minimal energy losses and maximum efficiency.",
        manufacturingImage: "/images/factory.jpg",
        headline: "As a provider of end-to-end energy solutions, Renfra Energy manufactures and builds Energy Storage Systems for our clients, enabling a more efficient, reliable and sustainable power supply to their facilities.",
        description: "We provide this hybrid solution, as Battery Energy Storage System (BESS) are needed since customers can store energy from the grid as it is produced from their farms and use it during peak hours, significantly saving on energy loss, which otherwise will either be banked or incur energy losses due to non utilization (Banking charges for power parking/banking on grid that has been generated from the farms but not immediately used are now either getting expensive or the Discoms are removing this service totally.",
        heroImage: "/images/energy-banner.svg",
        bannerImage: "/images/sol-inner.png",
        twoColumnTitle: "Our commercial & industrial solutions include",
        stats: [
            {
                icon: "zap",
                label: "Ongoing Deployments",
                number: "250+",
                subtext: "Projects in progress",
                link: "/projects?status=ongoing"
            },
            {
                icon: "storage",
                label: "Storage Capacity",
                number: "10,000 MWh",
                subtext: "Capacity delivered",
                link: "/projects?status=completed"
            }
        ],
        features: [
            "Grid capacity allocation and Power evacuation",
            "Design & Engineering",
            "Technology Selection",
            "Site Readying & Construction",
            "Procurement & DC Coupling",
            "Installation & Testing",
            "Grid Permits & Approvals",
            "Commissioning",
            "Energy Management System (EMS)",
            "Fire Prevention & Detection Systems",
            "Grid Integration",
            "Lifecycle Maintenance"
        ],
        twoColumnFeatures: [
            "Grid capacity allocation and Power evacuation activities",
            "Design & Engineering",
            "Technology Selection",
            "Site readying/Construction",
            "Procurement",
            "Installation",
            "Grid Permits & Approvals",
            "Commissioning",
            "Energy Management System (Monitoring & Controlling)",
            "Fire prevention and detection systems",
            "Maintenance"
        ],
        twoColumnStats: [
            {
                icon: "/images/s1.png",
                number: "250",
                label: "Industrial Clients"
            },
            {
                icon: "/images/s2.png",
                number: "10000",
                label: "MW Capacity"
            }
        ],
        videoUrl: "#",
        projects: [
            {
                image: "/images/about.png",
                title: "Industrial BESS Installation",
                location: "Chennai, India",
                capacity: "100 MWh"
            },
            {
                image: "/images/about.png",
                title: "Grid-Scale Storage",
                location: "Hyderabad, India",
                capacity: "250 MWh"
            },
            {
                image: "/images/about.png",
                title: "Hybrid Solar+BESS",
                location: "Ahmedabad, India",
                capacity: "150 MWh"
            }
        ]
    },
    maintenance: {
        key: "maintenance",
        title: "Operations & Maintenance",
        intro: "As a leading developer of renewable energy projects, Renfra Energy ensures consistent system performance through O&M.",
        // introLines: [
        //   "At Renfra Energy, our journey to a sustainable energy future doesn't end with the construction of renewable project. The long-term success and profitability of your renewable energy project, whether it's a utility-scale solar farm, a wind power plant, or a sophisticated energy storage system, depend entirely on expert Operations & Maintenance (O&M) and Strategic Asset Management. Renfra Energy offers a fully integrated suite of services designed to ensure your renewable assets perform optimally, reliably, and profitably for their entire lifecycle. Our core mission is to minimize downtime and maximize energy production through proactive, predictive, and rapid response maintenance.",
        // ],
        headline: "At Renfra Energy, our journey to a sustainable energy future doesn't end with the construction of renewable project!!!.",
        description: "The long-term success and profitability of your renewable energy project—whether it's a utility-scale solar farm, a wind power plant, or a sophisticated energy storage system—depend entirely on expert Operations & Maintenance (O&M) and Strategic Asset Management. Renfra Energy offers a fully integrated suite of services designed to ensure your renewable assets perform optimally, reliably, and profitably for their entire lifecycle. We take on the technical and financial complexity so you can focus on your core business. Our core mission is to minimize downtime and maximize energy production through proactive, predictive, and rapid response maintenance.",
        heroImage: "/images/operation-banner.svg",
        bannerImage: "/images/sol-inner.png",
        twoColumnTitle: "Why choose Renfra Energy to power up your business:",
        stats: [
            {
                icon: "zap",
                label: "O&M",
                number: "462.5 MW",
                link: "/projects?status=ongoing"
            }
        ],
        features: [
            "Significant Cost Savings",
            "Energy Independence",
            "Customised System Design",
            "Guaranteed System Efficiency",
            "Annual & Emergency Maintenance"
        ],
        twoColumnFeatures: [
            "Significant Cost Savings",
            "Energy Independence",
            "Customised system design",
            "Guaranteed system efficiency",
            "Annual and emergency maintenance"
        ],
        twoColumnStats: [
            {
                icon: "/images/s1.png",
                number: "462.5 MW",
                label: "O & M"
            }
        ],
        videoUrl: "#",
        projects: [
            {
                image: "/images/about.png",
                title: "Multi-Site O&M Services",
                location: "Pan-India",
                capacity: "1000+ Assets"
            },
            {
                image: "/images/about.png",
                title: "Solar Farm Maintenance",
                location: "Rajasthan, India",
                capacity: "500 MW"
            },
            {
                image: "/images/about.png",
                title: "Wind Turbine Services",
                location: "Tamil Nadu, India",
                capacity: "250 MW"
            }
        ]
    },
    commercial: {
        key: "commercial",
        title: "Commercial and Industrial (C&I)",
        intro: "Renfra Energy has been in the forefront of providing a range of solutions to help Commercial & Industrial (C&I) customers meet their energy demand goals.",
        introLines: [
            "Renfra Energy has been in the forefront of providing a range of solutions to help Commercial & Industrial (C&I) customers meet their energy demand goals. We have assisted our clients to generate their own clean electricity directly by the development, installation and maintenance of renewable energy systems. Our standard SOPs aimed to ensure that we have a profitable and optimized energy production and reduced costs."
        ],
        headline: "Customized renewable energy transition solutions tailored for high-demand enterprises.",
        description: "Assisting commercial and industrial establishments to generate their own clean electricity directly by developing, installing, and maintaining captive-scale renewable energy systems.",
        heroImage: "/images/c&i-banner.svg",
        bannerImage: "/images/sol-inner.png",
        twoColumnTitle: "Our key greenfield activities supporting your renewable transition:",
        stats: [
            {
                icon: "zap",
                label: "Active Projects",
                number: "150",
                subtext: "Projects in progress",
                link: "/projects?status=ongoing"
            },
            {
                icon: "solar",
                label: "Delivered Capacity",
                number: "2,500 MWh",
                subtext: "Capacity completed",
                link: "/projects?status=completed"
            }
        ],
        features: [
            "Grid capacity allocation and Power evacuation",
            "Environmental Impact Assessment studies",
            "Land Acquisition and RoW",
            "Approvals & Liaison",
            "Engineering & Design",
            "Infrastructure Development",
            "Energy Systems Procurement",
            "Construction & Installation",
            "Commissioning",
            "Power Evacuation",
            "Energy Storage Solutions",
            "Lifecycle Asset Maintenance"
        ],
        twoColumnFeatures: [
            "Grid capacity allocation and Power evacuation activities",
            "Environmental Impact Assessment studies",
            "Land Acquisition and RoW",
            "Approvals & Liaison",
            "Engineering & Design",
            "Infrastructure Development",
            "Energy Systems Procurement",
            "Construction & Installation",
            "Commissioning",
            "Power evacuation",
            "Energy Storage Solutions",
            "Energy Management Systems",
            "Maintenance"
        ],
        twoColumnStats: [
            {
                icon: "/images/s1.png",
                number: "150",
                label: "Active Projects"
            },
            {
                icon: "/images/s2.png",
                number: "2500",
                label: "MWh Capacity"
            }
        ],
        videoUrl: "#",
        projects: [
            {
                image: "/images/about.png",
                title: "500MW Wind Farm",
                location: "Pune, India",
                capacity: "75 MW"
            },
            {
                image: "/images/about.png",
                title: "450MW Solar EPC",
                location: "Bangalore, India",
                capacity: "40 MW"
            },
            {
                image: "/images/about.png",
                title: "Warehouse Solar Rooftop",
                location: "Delhi NCR, India",
                capacity: "25 MW"
            }
        ]
    }
};
const UUID_KEY_MAP = {
    "ZGEwMjQxODktZDdiYi00YTYyLTkxNWYtMWQxMjIyMWZmYjgz": "solar",
    "NDM2YmYyYmEtZmI4Ni00OTVlLTkxMWQtYThjOTBmY2VhZGEx": "wind",
    "NjQ1MTRlNDQtYzdhZC00ZThhLWEwODEtNDc4MDAwZjhmODY5": "storage",
    "NmNlYTgxNWUtYWRhYy00Y2Y1LTk3ZGYtNmM3ZjE5ZjMzN2Q0": "maintenance",
    solar: "solar",
    wind: "wind",
    storage: "storage",
    bess: "storage",
    maintenance: "maintenance",
    commercial: "commercial"
};
// ==========================================
// 3. MAIN COMPONENT (CLIENT-SIDE)
// ==========================================
function SolutionInnerContent() {
    var _apiData_data, _apiImages_, _currentSolution_introLines, _currentSolution_introLines1, _currentSolution_stats_, _currentSolution_stats_1, _currentSolution_stats_2, _currentSolution_stats_3, _currentSolution_stats_4, _currentSolution_stats_5, _currentSolution_stats_6, _currentSolution_stats_7, _currentSolution_stats_8;
    _s();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const rawId = searchParams.get("id") || "solar";
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [allSolutions, setAllSolutions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [projects, setProjects] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])([]);
    const [apiData, setApiData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    // Determine active solution key
    const solutionKey = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SolutionInnerContent.useMemo[solutionKey]": ()=>{
            const cleanId = String(rawId).trim();
            if (UUID_KEY_MAP[cleanId]) return UUID_KEY_MAP[cleanId];
            const lower = cleanId.toLowerCase();
            if (lower.includes("wind")) return "wind";
            if (lower.includes("storage") || lower.includes("bess") || lower.includes("battery")) return "storage";
            if (lower.includes("maint") || lower.includes("o&m")) return "maintenance";
            if (lower.includes("comm") || lower.includes("c&i")) return "commercial";
            return "solar";
        }
    }["SolutionInnerContent.useMemo[solutionKey]"], [
        rawId
    ]);
    // Fetch full solutions list for "Related Solutions"
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SolutionInnerContent.useEffect": ()=>{
            const fetchSolutionsList = {
                "SolutionInnerContent.useEffect.fetchSolutionsList": async ()=>{
                    try {
                        var _res_data;
                        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosGet"].get("masters/solutions/get/?web_sts=1&active_status=1");
                        if ((_res_data = res.data) === null || _res_data === void 0 ? void 0 : _res_data.data) {
                            setAllSolutions(res.data.data);
                        }
                    } catch (err) {
                        console.error("Solutions List Error:", err);
                    }
                }
            }["SolutionInnerContent.useEffect.fetchSolutionsList"];
            fetchSolutionsList();
        }
    }["SolutionInnerContent.useEffect"], []);
    // Fetch projects list
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SolutionInnerContent.useEffect": ()=>{
            const fetchProjects = {
                "SolutionInnerContent.useEffect.fetchProjects": async ()=>{
                    var _SOLUTIONS_DATA_solutionKey;
                    setProjects(((_SOLUTIONS_DATA_solutionKey = SOLUTIONS_DATA[solutionKey]) === null || _SOLUTIONS_DATA_solutionKey === void 0 ? void 0 : _SOLUTIONS_DATA_solutionKey.projects) || []);
                    try {
                        var _res_data;
                        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosGet"].get("masters/projects/get/?web_sts=1");
                        if ((_res_data = res.data) === null || _res_data === void 0 ? void 0 : _res_data.data) {
                            const formatted = res.data.data.map({
                                "SolutionInnerContent.useEffect.fetchProjects.formatted": (p)=>({
                                        image: p.image_path ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BASE_URL"] + p.image_path : "/images/about.png",
                                        title: p.project_title || p.title || "Project",
                                        location: p.location || "",
                                        capacity: p.capacity || ""
                                    })
                            }["SolutionInnerContent.useEffect.fetchProjects.formatted"]);
                            setProjects(formatted);
                        }
                    } catch (err) {
                        console.error("Projects Fetch Error:", err);
                    }
                }
            }["SolutionInnerContent.useEffect.fetchProjects"];
            fetchProjects();
        }
    }["SolutionInnerContent.useEffect"], [
        solutionKey
    ]);
    // Fetch API content for this specific solution ID
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SolutionInnerContent.useEffect": ()=>{
            const fetchSolutionContent = {
                "SolutionInnerContent.useEffect.fetchSolutionContent": async ()=>{
                    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
                    ;
                    try {
                        var _res_data_data;
                        setLoading(true);
                        const res = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["axiosGet"].get("/masters/solutions/content/get/?solution_id=".concat(rawId, "&web_sts=1"));
                        const root = (_res_data_data = res.data.data) === null || _res_data_data === void 0 ? void 0 : _res_data_data[0];
                        if (root) {
                            setApiData(root);
                        }
                    } catch (err) {
                        // Fallback to static data
                        console.warn("Using static dataset for solution:", solutionKey);
                    } finally{
                        setLoading(false);
                    }
                }
            }["SolutionInnerContent.useEffect.fetchSolutionContent"];
            fetchSolutionContent();
        }
    }["SolutionInnerContent.useEffect"], [
        rawId,
        solutionKey
    ]);
    // Merge static dictionary with API content if available
    const currentSolution = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SolutionInnerContent.useMemo[currentSolution]": ()=>{
            var _apiData_data_twocolumn_, _apiData_data_twocolumn, _apiData_data, _apiData_data_twocolumn_1, _apiData_data_twocolumn1, _apiData_data1;
            const base = SOLUTIONS_DATA[solutionKey] || SOLUTIONS_DATA.solar;
            if (!apiData) return base;
            // Extract dynamic features from twocolumn HTML if available
            let dynamicFeatures = base.features;
            let dynamicTitle = base.twoColumnTitle;
            if (((_apiData_data = apiData.data) === null || _apiData_data === void 0 ? void 0 : (_apiData_data_twocolumn = _apiData_data.twocolumn) === null || _apiData_data_twocolumn === void 0 ? void 0 : (_apiData_data_twocolumn_ = _apiData_data_twocolumn[0]) === null || _apiData_data_twocolumn_ === void 0 ? void 0 : _apiData_data_twocolumn_.description) && "object" !== "undefined") {
                try {
                    var _doc_querySelector;
                    const parser = new DOMParser();
                    const doc = parser.parseFromString(apiData.data.twocolumn[0].description, "text/html");
                    const h2 = (_doc_querySelector = doc.querySelector("h2")) === null || _doc_querySelector === void 0 ? void 0 : _doc_querySelector.textContent.trim();
                    if (h2) dynamicTitle = h2;
                    const lis = Array.from(doc.querySelectorAll("li")).map({
                        "SolutionInnerContent.useMemo[currentSolution].lis": (li)=>li.textContent.replace(/\u00a0/g, " ").trim()
                    }["SolutionInnerContent.useMemo[currentSolution].lis"]).filter(Boolean);
                    // Only override if meaningful items found
                    if (lis.length >= 6) {
                        dynamicFeatures = lis;
                    }
                } catch (e) {
                    console.warn("Failed to parse twocolumn html:", e);
                }
            }
            // Extract dynamic stats if available
            let dynamicStats = base.stats;
            const innerStats = (_apiData_data1 = apiData.data) === null || _apiData_data1 === void 0 ? void 0 : (_apiData_data_twocolumn1 = _apiData_data1.twocolumn) === null || _apiData_data_twocolumn1 === void 0 ? void 0 : (_apiData_data_twocolumn_1 = _apiData_data_twocolumn1[0]) === null || _apiData_data_twocolumn_1 === void 0 ? void 0 : _apiData_data_twocolumn_1.inner_stats;
            if (Array.isArray(innerStats) && innerStats.length >= 2) {
                dynamicStats = [
                    {
                        icon: "zap",
                        label: innerStats[0].label || base.stats[0].label,
                        number: innerStats[0].value || base.stats[0].number,
                        subtext: "Projects in progress",
                        link: "/projects?status=ongoing"
                    },
                    {
                        icon: solutionKey === "wind" ? "wind" : "solar",
                        label: innerStats[1].label || base.stats[1].label,
                        number: innerStats[1].value || base.stats[1].number,
                        subtext: "Projects completed",
                        link: "/projects?status=completed"
                    }
                ];
            }
            const bannerImg = apiData.banner_image_path ? "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BASE_URL"]).concat(apiData.banner_image_path) : base.bannerImage;
            return {
                ...base,
                title: apiData.solution_name || base.title,
                headline: apiData.sub_title || base.headline,
                heroImage: bannerImg,
                bannerImage: bannerImg,
                twoColumnTitle: dynamicTitle,
                stats: dynamicStats,
                features: dynamicFeatures
            };
        }
    }["SolutionInnerContent.useMemo[currentSolution]"], [
        solutionKey,
        apiData
    ]);
    const apiImages = (apiData === null || apiData === void 0 ? void 0 : (_apiData_data = apiData.data) === null || _apiData_data === void 0 ? void 0 : _apiData_data.image) || [];
    const rightColumnImage = ((_apiImages_ = apiImages[0]) === null || _apiImages_ === void 0 ? void 0 : _apiImages_.file_path) ? "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BASE_URL"]).concat(apiImages[0].file_path) : currentSolution.manufacturingImage || currentSolution.heroImage || "/images/sol-inner.png";
    // Related Solutions (exclude current)
    const relatedSolutions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SolutionInnerContent.useMemo[relatedSolutions]": ()=>{
            var _SOLUTIONS_DATA_solutionKey;
            const fallback = (((_SOLUTIONS_DATA_solutionKey = SOLUTIONS_DATA[solutionKey]) === null || _SOLUTIONS_DATA_solutionKey === void 0 ? void 0 : _SOLUTIONS_DATA_solutionKey.relatedSolutions) || []).map({
                "SolutionInnerContent.useMemo[relatedSolutions].fallback": (solution)=>({
                        ...solution,
                        link: "/solutions"
                    })
            }["SolutionInnerContent.useMemo[relatedSolutions].fallback"]);
            const list = allSolutions.filter({
                "SolutionInnerContent.useMemo[relatedSolutions].list": (s)=>s.data_uniq_id !== rawId
            }["SolutionInnerContent.useMemo[relatedSolutions].list"]);
            if (list.length === 0) return fallback;
            return list.slice(0, 3).map({
                "SolutionInnerContent.useMemo[relatedSolutions]": (s)=>({
                        imgSrc: s.image_path ? "".concat(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$api$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BASE_URL"]).concat(s.image_path) : "/images/sol2.png",
                        subtitle: s.title,
                        description: s.description || "Explore this renewable energy solution.",
                        link: "/solutions-details?id=".concat(s.data_uniq_id)
                    })
            }["SolutionInnerContent.useMemo[relatedSolutions]"]);
        }
    }["SolutionInnerContent.useMemo[relatedSolutions]"], [
        allSolutions,
        rawId,
        solutionKey
    ]);
    // Helper to render appropriate icon for cards
    const renderCardIcon = ()=>{
        switch(solutionKey){
            case "wind":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WindTurbineIcon, {
                    className: "w-6 h-6 text-[#3CA948]"
                }, void 0, false, {
                    fileName: "[project]/src/app/solutions-details/page.js",
                    lineNumber: 649,
                    columnNumber: 16
                }, this);
            case "storage":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BatteryStorageIcon, {
                    className: "w-6 h-6 text-[#3CA948]"
                }, void 0, false, {
                    fileName: "[project]/src/app/solutions-details/page.js",
                    lineNumber: 651,
                    columnNumber: 16
                }, this);
            case "maintenance":
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(MaintenanceWrenchIcon, {
                    className: "w-6 h-6 text-[#3CA948]"
                }, void 0, false, {
                    fileName: "[project]/src/app/solutions-details/page.js",
                    lineNumber: 653,
                    columnNumber: 16
                }, this);
            default:
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SolarGridIcon, {
                    className: "w-6 h-6 text-[#3CA948]"
                }, void 0, false, {
                    fileName: "[project]/src/app/solutions-details/page.js",
                    lineNumber: 655,
                    columnNumber: 16
                }, this);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "w-full min-h-screen bg-gradient-to-b from-[#eaf4fb] via-[#f5fafd] to-white relative overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$Inner$2d$bannersol$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                title: currentSolution.title,
                bgImage: currentSolution.bannerImage || "/images/sol-inner.png"
            }, void 0, false, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 661,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10 pb-0 sm:pb-18",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "w-full pt-8 sm:pt-12 md:pt-14 pb-8 sm:pb-12",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "lg:col-span-6 xl:col-span-6 pr-0 lg:pr-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-2.5 mb-3 sm:mb-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-7 sm:w-8 h-0.5 bg-[#3CA948]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/solutions-details/page.js",
                                                        lineNumber: 678,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-[#3CA948] text-xs font-black uppercase tracking-widest ",
                                                        children: "OUR SOLUTIONS"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/solutions-details/page.js",
                                                        lineNumber: 679,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/solutions-details/page.js",
                                                lineNumber: 677,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "text-2xl sm:text-3xl font-extrabold text-left mb-4 text-[#1A202C]",
                                                children: currentSolution.title
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/solutions-details/page.js",
                                                lineNumber: 685,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-base sm:text-lg font-bold text-[#1f3d5b] leading-snug mb-4 max-w-xl",
                                                children: currentSolution.headline
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/solutions-details/page.js",
                                                lineNumber: 690,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl",
                                                children: currentSolution.description
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/solutions-details/page.js",
                                                lineNumber: 695,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/solutions-details/page.js",
                                        lineNumber: 675,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "lg:col-span-6 xl:col-span-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative w-full h-[240px] sm:h-[300px] lg:h-[340px] rounded-3xl overflow-hidden shadow-sm border border-slate-100/80",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                src: rightColumnImage,
                                                alt: currentSolution.title,
                                                fill: true,
                                                className: "object-cover object-center",
                                                priority: true
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/solutions-details/page.js",
                                                lineNumber: 703,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/solutions-details/page.js",
                                            lineNumber: 702,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/solutions-details/page.js",
                                        lineNumber: 701,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/solutions-details/page.js",
                                lineNumber: 672,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/solutions-details/page.js",
                            lineNumber: 671,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/solutions-details/page.js",
                        lineNumber: 670,
                        columnNumber: 9
                    }, this),
                    (((_currentSolution_introLines = currentSolution.introLines) === null || _currentSolution_introLines === void 0 ? void 0 : _currentSolution_introLines.length) > 0 || currentSolution.showManufacturing) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "w-full pb-10 sm:pb-14",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 space-y-8",
                            children: (_currentSolution_introLines1 = currentSolution.introLines) === null || _currentSolution_introLines1 === void 0 ? void 0 : _currentSolution_introLines1.map((paragraph, index)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "max-w-5xl text-sm sm:text-base leading-relaxed text-slate-600",
                                    children: paragraph
                                }, "intro-".concat(index), false, {
                                    fileName: "[project]/src/app/solutions-details/page.js",
                                    lineNumber: 721,
                                    columnNumber: 17
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/solutions-details/page.js",
                            lineNumber: 719,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/solutions-details/page.js",
                        lineNumber: 718,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "w-full mb-12 sm:mb-16",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative w-full h-[180px] sm:h-[200px] md:h-[220px] rounded-3xl overflow-hidden shadow-md",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                        src: currentSolution.bannerImage || "/images/sol-inner.png",
                                        alt: "Renewable energy panorama",
                                        fill: true,
                                        className: "object-cover object-center"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/solutions-details/page.js",
                                        lineNumber: 741,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-[#1a443c]/85 to-[#163c35]"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/solutions-details/page.js",
                                        lineNumber: 749,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 flex items-center justify-end px-6 sm:px-10 md:px-14",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "flex items-center gap-4 sm:gap-10 md:gap-12",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3 sm:gap-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#48bb78] text-white flex items-center justify-center shrink-0 shadow-sm",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                                                className: "w-5 h-5 fill-white text-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/solutions-details/page.js",
                                                                lineNumber: 758,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                            lineNumber: 757,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-white/85 text-xs font-semibold",
                                                                    children: ((_currentSolution_stats_ = currentSolution.stats[0]) === null || _currentSolution_stats_ === void 0 ? void 0 : _currentSolution_stats_.label) || "Ongoing Projects"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                                    lineNumber: 761,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-white font-extrabold text-xl sm:text-4xl leading-tight my-0.5",
                                                                    children: ((_currentSolution_stats_1 = currentSolution.stats[0]) === null || _currentSolution_stats_1 === void 0 ? void 0 : _currentSolution_stats_1.number) || "12"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                                    lineNumber: 764,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex items-center gap-1 text-white/75 hover:text-white text-xs font-medium transition-colors",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: ((_currentSolution_stats_2 = currentSolution.stats[0]) === null || _currentSolution_stats_2 === void 0 ? void 0 : _currentSolution_stats_2.subtext) || ""
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                                            lineNumber: 771,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        ((_currentSolution_stats_3 = currentSolution.stats[0]) === null || _currentSolution_stats_3 === void 0 ? void 0 : _currentSolution_stats_3.subtext) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-emerald-400 text-sm",
                                                                            children: "→"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                                            lineNumber: 772,
                                                                            columnNumber: 63
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                                    lineNumber: 767,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                            lineNumber: 760,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                    lineNumber: 756,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-px h-14 sm:h-16 bg-white/20"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                    lineNumber: 778,
                                                    columnNumber: 19
                                                }, this),
                                                ((_currentSolution_stats_4 = currentSolution.stats[1]) === null || _currentSolution_stats_4 === void 0 ? void 0 : _currentSolution_stats_4.label) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-3 sm:gap-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-[#48bb78] text-white flex items-center justify-center shrink-0 shadow-sm",
                                                            children: solutionKey === "wind" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(WindTurbineIcon, {
                                                                className: "w-5 h-5 text-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/solutions-details/page.js",
                                                                lineNumber: 784,
                                                                columnNumber: 25
                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SolarGridIcon, {
                                                                className: "w-5 h-5 text-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/solutions-details/page.js",
                                                                lineNumber: 786,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                            lineNumber: 782,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-white/85 text-xs font-semibold",
                                                                    children: ((_currentSolution_stats_5 = currentSolution.stats[1]) === null || _currentSolution_stats_5 === void 0 ? void 0 : _currentSolution_stats_5.label) || ""
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                                    lineNumber: 790,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-white font-extrabold text-xl sm:text-4xl leading-tight my-0.5",
                                                                    children: ((_currentSolution_stats_6 = currentSolution.stats[1]) === null || _currentSolution_stats_6 === void 0 ? void 0 : _currentSolution_stats_6.number) || ""
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                                    lineNumber: 793,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                    href: ((_currentSolution_stats_7 = currentSolution.stats[1]) === null || _currentSolution_stats_7 === void 0 ? void 0 : _currentSolution_stats_7.link) || "/projects",
                                                                    className: "flex items-center gap-1 text-white/75 hover:text-white text-xs font-medium transition-colors",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            children: ((_currentSolution_stats_8 = currentSolution.stats[1]) === null || _currentSolution_stats_8 === void 0 ? void 0 : _currentSolution_stats_8.subtext) || "Projects completed"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                                            lineNumber: 800,
                                                                            columnNumber: 25
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                            className: "text-emerald-400 text-sm",
                                                                            children: "→"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                                            lineNumber: 801,
                                                                            columnNumber: 25
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                                    lineNumber: 796,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                            lineNumber: 789,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                    lineNumber: 781,
                                                    columnNumber: 56
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/solutions-details/page.js",
                                            lineNumber: 753,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/solutions-details/page.js",
                                        lineNumber: 752,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/solutions-details/page.js",
                                lineNumber: 739,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/solutions-details/page.js",
                            lineNumber: 738,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/solutions-details/page.js",
                        lineNumber: 737,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "w-full pb-16 sm:pb-20",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-8",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "w-8 h-0.5 bg-[#3CA948] mb-3 sm:mb-4"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/solutions-details/page.js",
                                            lineNumber: 820,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "text-2xl sm:text-3xl font-extrabold text-left mb-8 text-[#1A202C]",
                                            children: currentSolution.twoColumnTitle || "We offer our C&I customers end to end solutions"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/solutions-details/page.js",
                                            lineNumber: 821,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/solutions-details/page.js",
                                    lineNumber: 819,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5",
                                    children: currentSolution.features.map((feature, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all duration-200 flex items-center justify-between gap-3.5 group cursor-pointer",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "w-12 h-12 rounded-xl bg-[#EAF7ED] text-[#3CA948] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform",
                                                    children: renderCardIcon()
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                    lineNumber: 835,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-emerald-800 transition-colors leading-snug flex-1",
                                                    children: feature
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                    lineNumber: 840,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/src/app/solutions-details/page.js",
                                            lineNumber: 830,
                                            columnNumber: 17
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/solutions-details/page.js",
                                    lineNumber: 828,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/solutions-details/page.js",
                            lineNumber: 816,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/solutions-details/page.js",
                        lineNumber: 815,
                        columnNumber: 9
                    }, this),
                    projects.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "bg-[#F8FAFC] py-12 border-t border-slate-200/60",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-2xl sm:text-3xl font-extrabold text-left mb-8 text-[#1A202C]",
                                    children: "Our Projects"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/solutions-details/page.js",
                                    lineNumber: 859,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$ProjectsSlider$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                    projects: projects
                                }, void 0, false, {
                                    fileName: "[project]/src/app/solutions-details/page.js",
                                    lineNumber: 862,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/solutions-details/page.js",
                            lineNumber: 858,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/solutions-details/page.js",
                        lineNumber: 857,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-[#fff]",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8 py-6",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                href: "/solutions",
                                className: "inline-flex items-center gap-2 text-[#293E52] hover:text-[#3CA948] font-bold text-sm transition-colors",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                        className: "w-4 h-4"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/solutions-details/page.js",
                                        lineNumber: 876,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "Go back to Solutions"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/solutions-details/page.js",
                                        lineNumber: 877,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/solutions-details/page.js",
                                lineNumber: 872,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/solutions-details/page.js",
                            lineNumber: 871,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/solutions-details/page.js",
                        lineNumber: 870,
                        columnNumber: 9
                    }, this),
                    relatedSolutions.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "bg-[#fff] ",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "w-full max-w-[85rem] 2xl:max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-8",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-2xl sm:text-3xl font-extrabold text-left mb-8 text-[#1A202C]",
                                    children: "Related Solutions"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/solutions-details/page.js",
                                    lineNumber: 888,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
                                    children: relatedSolutions.map((card, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-start justify-between mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center p-2 border border-slate-100",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                        src: card.imgSrc,
                                                                        alt: card.subtitle,
                                                                        width: 40,
                                                                        height: 40,
                                                                        className: "w-8 h-8 object-contain"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/solutions-details/page.js",
                                                                        lineNumber: 900,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                                    lineNumber: 899,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                                    href: card.link,
                                                                    className: "w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-[#3CA948] hover:bg-emerald-50 transition-colors",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$external$2d$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ExternalLink$3e$__["ExternalLink"], {
                                                                        className: "w-4 h-4"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/solutions-details/page.js",
                                                                        lineNumber: 912,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                                    lineNumber: 908,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                            lineNumber: 898,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                            className: "text-base sm:text-lg font-bold text-[#293E52] mb-2",
                                                            children: card.subtitle
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                            lineNumber: 915,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-3",
                                                            dangerouslySetInnerHTML: {
                                                                __html: card.description
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/solutions-details/page.js",
                                                            lineNumber: 918,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                    lineNumber: 897,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mt-5 pt-4 border-t border-slate-100 flex items-center justify-between",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                                        href: card.link,
                                                        className: "text-xs font-bold text-[#329ACD] hover:text-[#3CA948] flex items-center gap-1 transition-colors",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                children: "Explore Solution"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/solutions-details/page.js",
                                                                lineNumber: 929,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                className: "w-3.5 h-3.5"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/solutions-details/page.js",
                                                                lineNumber: 930,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/solutions-details/page.js",
                                                        lineNumber: 925,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/solutions-details/page.js",
                                                    lineNumber: 924,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/src/app/solutions-details/page.js",
                                            lineNumber: 893,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/solutions-details/page.js",
                                    lineNumber: 891,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/solutions-details/page.js",
                            lineNumber: 887,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/solutions-details/page.js",
                        lineNumber: 886,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/solutions-details/page.js",
                lineNumber: 666,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/solutions-details/page.js",
        lineNumber: 660,
        columnNumber: 5
    }, this);
}
_s(SolutionInnerContent, "tuQqRQaQgaImYMNqUxF/HVfeXYc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"]
    ];
});
_c4 = SolutionInnerContent;
function SolutionInnerPage() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
        fallback: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "min-h-[50vh] flex items-center justify-center text-slate-400 font-semibold uppercase tracking-wider text-xs",
            children: "Loading Solutions Details..."
        }, void 0, false, {
            fileName: "[project]/src/app/solutions-details/page.js",
            lineNumber: 953,
            columnNumber: 9
        }, void 0),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(SolutionInnerContent, {}, void 0, false, {
            fileName: "[project]/src/app/solutions-details/page.js",
            lineNumber: 960,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/solutions-details/page.js",
        lineNumber: 951,
        columnNumber: 5
    }, this);
}
_c5 = SolutionInnerPage;
var _c, _c1, _c2, _c3, _c4, _c5;
__turbopack_context__.k.register(_c, "SolarGridIcon");
__turbopack_context__.k.register(_c1, "WindTurbineIcon");
__turbopack_context__.k.register(_c2, "BatteryStorageIcon");
__turbopack_context__.k.register(_c3, "MaintenanceWrenchIcon");
__turbopack_context__.k.register(_c4, "SolutionInnerContent");
__turbopack_context__.k.register(_c5, "SolutionInnerPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=src_43ffc7ff._.js.map