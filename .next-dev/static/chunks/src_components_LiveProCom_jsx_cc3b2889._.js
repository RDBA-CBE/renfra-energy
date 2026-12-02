(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/src/components/LiveProCom.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LiveProCom
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$MapContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/MapContainer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Marker$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/Marker.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Popup$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/Popup.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$TileLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-leaflet/lib/TileLayer.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/leaflet/dist/leaflet-src.js [app-client] (ecmascript)");
"use client";
;
;
;
;
const PROJECTS = {
    completed: [
        {
            name: "Tiruvallur Solar Project",
            location: "Tiruvallur, Tamil Nadu",
            capacity: "32.5 MWp",
            position: [
                13.14,
                79.91
            ]
        },
        {
            name: "Viluppuram Solar Project",
            location: "Viluppuram, Tamil Nadu",
            capacity: "9.1 MWp",
            position: [
                11.94,
                79.49
            ]
        },
        {
            name: "Kallakurichi Solar Project",
            location: "Kallakurichi, Tamil Nadu",
            capacity: "97.5 MWp",
            position: [
                11.74,
                78.96
            ]
        },
        {
            name: "Trichy Renewable Project",
            location: "Tiruchirappalli, Tamil Nadu",
            capacity: "110 kV Grid",
            position: [
                10.79,
                78.70
            ]
        },
        {
            name: "Tuticorin Wind Project",
            location: "Thoothukudi, Tamil Nadu",
            capacity: "139 MW",
            position: [
                8.81,
                78.14
            ]
        }
    ],
    ongoing: [
        {
            name: "Nagapattinam Solar Project",
            location: "Nagapattinam, Tamil Nadu",
            capacity: "19 MW",
            position: [
                10.77,
                79.84
            ]
        },
        {
            name: "Ramanathapuram Renewable Project",
            location: "Ramanathapuram, Tamil Nadu",
            capacity: "65 MW",
            position: [
                9.37,
                78.83
            ]
        },
        {
            name: "Karur Wind Project",
            location: "Karur, Tamil Nadu",
            capacity: "49.5 MW",
            position: [
                10.96,
                78.08
            ]
        },
        {
            name: "Tiruvannamalai Solar Project",
            location: "Tiruvannamalai, Tamil Nadu",
            capacity: "6.5 MWp",
            position: [
                12.23,
                79.07
            ]
        }
    ]
};
const STATUS = {
    completed: {
        label: "Completed projects",
        color: "#0f766e",
        markerClass: "project-map-marker-completed"
    },
    ongoing: {
        label: "Ongoing projects",
        color: "#d97706",
        markerClass: "project-map-marker-ongoing"
    }
};
function createMarkerIcon(status) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$leaflet$2f$dist$2f$leaflet$2d$src$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].divIcon({
        className: "project-map-marker-wrap",
        html: '<span class="project-map-marker '.concat(STATUS[status].markerClass, '"><span></span></span>'),
        iconSize: [
            22,
            22
        ],
        iconAnchor: [
            11,
            11
        ],
        popupAnchor: [
            0,
            -13
        ]
    });
}
function LiveProCom(param) {
    let { status } = param;
    const projects = PROJECTS[status];
    const statusInfo = STATUS[status];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
        className: "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,0.28)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex items-center justify-between gap-4 border-b border-slate-100 px-5 py-4 sm:px-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xs font-bold uppercase tracking-[0.16em] text-slate-400",
                                children: "Renfra Energy"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LiveProCom.jsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "mt-1 text-lg font-bold text-slate-800 sm:text-xl",
                                children: statusInfo.label
                            }, void 0, false, {
                                fileName: "[project]/src/components/LiveProCom.jsx",
                                lineNumber: 47,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LiveProCom.jsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold",
                        style: {
                            backgroundColor: "".concat(statusInfo.color, "18"),
                            color: statusInfo.color
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "h-2 w-2 rounded-full",
                                style: {
                                    backgroundColor: statusInfo.color
                                }
                            }, void 0, false, {
                                fileName: "[project]/src/components/LiveProCom.jsx",
                                lineNumber: 53,
                                columnNumber: 11
                            }, this),
                            projects.length,
                            " locations"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LiveProCom.jsx",
                        lineNumber: 49,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LiveProCom.jsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative h-[360px] sm:h-[410px]",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$MapContainer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MapContainer"], {
                        center: [
                            11.15,
                            78.65
                        ],
                        zoom: 7,
                        minZoom: 6,
                        maxZoom: 12,
                        scrollWheelZoom: false,
                        className: "h-full w-full",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$TileLayer$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TileLayer"], {
                                attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
                                url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            }, void 0, false, {
                                fileName: "[project]/src/components/LiveProCom.jsx",
                                lineNumber: 67,
                                columnNumber: 11
                            }, this),
                            projects.map((project)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Marker$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Marker"], {
                                    position: project.position,
                                    icon: createMarkerIcon(status),
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$leaflet$2f$lib$2f$Popup$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Popup"], {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "min-w-[160px] p-1",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                    className: "block text-sm text-slate-800",
                                                    children: project.name
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/LiveProCom.jsx",
                                                    lineNumber: 75,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mt-1 block text-xs text-slate-500",
                                                    children: project.location
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/LiveProCom.jsx",
                                                    lineNumber: 76,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mt-2 block text-xs font-bold",
                                                    style: {
                                                        color: statusInfo.color
                                                    },
                                                    children: project.capacity
                                                }, void 0, false, {
                                                    fileName: "[project]/src/components/LiveProCom.jsx",
                                                    lineNumber: 77,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/components/LiveProCom.jsx",
                                            lineNumber: 74,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/components/LiveProCom.jsx",
                                        lineNumber: 73,
                                        columnNumber: 15
                                    }, this)
                                }, project.name, false, {
                                    fileName: "[project]/src/components/LiveProCom.jsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/components/LiveProCom.jsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "pointer-events-none absolute bottom-4 left-4 rounded-xl bg-white/90 px-3 py-2 text-xs font-semibold text-slate-600 shadow-md backdrop-blur-sm",
                        children: "Drag to explore | Click a marker for details"
                    }, void 0, false, {
                        fileName: "[project]/src/components/LiveProCom.jsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/components/LiveProCom.jsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/components/LiveProCom.jsx",
        lineNumber: 43,
        columnNumber: 5
    }, this);
}
_c = LiveProCom;
var _c;
__turbopack_context__.k.register(_c, "LiveProCom");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/src/components/LiveProCom.jsx [app-client] (ecmascript, next/dynamic entry)", ((__turbopack_context__) => {

__turbopack_context__.n(__turbopack_context__.i("[project]/src/components/LiveProCom.jsx [app-client] (ecmascript)"));
}),
]);

//# sourceMappingURL=src_components_LiveProCom_jsx_cc3b2889._.js.map