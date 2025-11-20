(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/scroll-to-top.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ScrollToTop",
    ()=>ScrollToTop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const ScrollToTop = ()=>{
    _s();
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollToTop.useEffect": ()=>{
            const toggleVisibility = {
                "ScrollToTop.useEffect.toggleVisibility": ()=>{
                    if (window.scrollY > 300) {
                        setIsVisible(true);
                    } else {
                        setIsVisible(false);
                    }
                }
            }["ScrollToTop.useEffect.toggleVisibility"];
            window.addEventListener('scroll', toggleVisibility);
            return ({
                "ScrollToTop.useEffect": ()=>window.removeEventListener('scroll', toggleVisibility)
            })["ScrollToTop.useEffect"];
        }
    }["ScrollToTop.useEffect"], []);
    const scrollToTop = ()=>{
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: isVisible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            onClick: scrollToTop,
            className: "fixed bottom-8 right-8 z-40 p-3 rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/50 hover:shadow-xl hover:shadow-primary/60 transition-all duration-300 transform hover:scale-110 animate-scale-in",
            "aria-label": "Scroll to top",
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "w-5 h-5 animate-bounce",
                style: {
                    animationDelay: '0.1s'
                },
                fill: "none",
                stroke: "currentColor",
                viewBox: "0 0 24 24",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeWidth: 2,
                    d: "M5 10l7-7m0 0l7 7m-7-7v18"
                }, void 0, false, {
                    fileName: "[project]/components/scroll-to-top.tsx",
                    lineNumber: 43,
                    columnNumber: 13
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/components/scroll-to-top.tsx",
                lineNumber: 36,
                columnNumber: 11
            }, ("TURBOPACK compile-time value", void 0))
        }, void 0, false, {
            fileName: "[project]/components/scroll-to-top.tsx",
            lineNumber: 31,
            columnNumber: 9
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false);
};
_s(ScrollToTop, "J3yJOyGdBT4L7hs1p1XQYVGMdrY=");
_c = ScrollToTop;
var _c;
__turbopack_context__.k.register(_c, "ScrollToTop");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/magic-cursor.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MagicCursor",
    ()=>MagicCursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const MagicCursor = ()=>{
    _s();
    const cursorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const trailRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mouseXRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const mouseYRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const cursorXRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const cursorYRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "MagicCursor.useEffect": ()=>{
            const handleMouseMove = {
                "MagicCursor.useEffect.handleMouseMove": (e)=>{
                    mouseXRef.current = e.clientX;
                    mouseYRef.current = e.clientY;
                    // Create trail effect
                    if (Math.random() > 0.8 && trailRef.current) {
                        const trail = document.createElement('div');
                        trail.className = 'fixed w-2 h-2 bg-accent/40 rounded-full pointer-events-none';
                        trail.style.left = `${e.clientX}px`;
                        trail.style.top = `${e.clientY}px`;
                        trail.style.transform = 'translate(-50%, -50%)';
                        trail.style.animation = 'fadeOut 0.6s ease-out forwards';
                        trail.style.zIndex = '40';
                        trailRef.current.appendChild(trail);
                        setTimeout({
                            "MagicCursor.useEffect.handleMouseMove": ()=>trail.remove()
                        }["MagicCursor.useEffect.handleMouseMove"], 600);
                    }
                }
            }["MagicCursor.useEffect.handleMouseMove"];
            const animateCursor = {
                "MagicCursor.useEffect.animateCursor": ()=>{
                    if (!cursorRef.current) return;
                    // Smooth cursor follow with easing
                    cursorXRef.current += (mouseXRef.current - cursorXRef.current) * 0.2;
                    cursorYRef.current += (mouseYRef.current - cursorYRef.current) * 0.2;
                    cursorRef.current.style.left = `${cursorXRef.current}px`;
                    cursorRef.current.style.top = `${cursorYRef.current}px`;
                    requestAnimationFrame(animateCursor);
                }
            }["MagicCursor.useEffect.animateCursor"];
            window.addEventListener('mousemove', handleMouseMove);
            animateCursor();
            return ({
                "MagicCursor.useEffect": ()=>{
                    window.removeEventListener('mousemove', handleMouseMove);
                }
            })["MagicCursor.useEffect"];
        }
    }["MagicCursor.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
        @keyframes fadeOut {
          to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0);
          }
        }
        
        @keyframes cursorPulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            box-shadow: 0 0 20px rgba(168, 85, 247, 0.6), inset 0 0 10px rgba(168, 85, 247, 0.3);
          }
          50% {
            transform: translate(-50%, -50%) scale(1.2);
            box-shadow: 0 0 40px rgba(168, 85, 247, 0.8), inset 0 0 15px rgba(168, 85, 247, 0.5);
          }
        }
      `
            }, void 0, false, {
                fileName: "[project]/components/magic-cursor.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: trailRef,
                className: "fixed inset-0 pointer-events-none",
                style: {
                    zIndex: 40
                }
            }, void 0, false, {
                fileName: "[project]/components/magic-cursor.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: cursorRef,
                className: "fixed w-6 h-6 pointer-events-none mix-blend-screen",
                style: {
                    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.8) 0%, rgba(168, 85, 247, 0.4) 70%, transparent 100%)',
                    boxShadow: '0 0 20px rgba(168, 85, 247, 0.6), inset 0 0 10px rgba(168, 85, 247, 0.3)',
                    zIndex: 40,
                    animation: 'cursorPulse 2s ease-in-out infinite',
                    borderRadius: '50%'
                }
            }, void 0, false, {
                fileName: "[project]/components/magic-cursor.tsx",
                lineNumber: 80,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: cursorRef,
                className: "fixed w-8 h-8 pointer-events-none",
                style: {
                    left: 'var(--cursor-x, 0px)',
                    top: 'var(--cursor-y, 0px)',
                    border: '2px solid rgba(168, 85, 247, 0.3)',
                    borderRadius: '50%',
                    zIndex: 40,
                    transform: 'translate(-50%, -50%)',
                    animation: 'spin 4s linear infinite'
                }
            }, void 0, false, {
                fileName: "[project]/components/magic-cursor.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true);
};
_s(MagicCursor, "RurIjyMNL1c0rvIgZY3ze+pDad4=");
_c = MagicCursor;
var _c;
__turbopack_context__.k.register(_c, "MagicCursor");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/dynamic-background.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DynamicBackground",
    ()=>DynamicBackground
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
const DynamicBackground = ()=>{
    _s();
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DynamicBackground.useEffect": ()=>{
            const canvas = canvasRef.current;
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (!ctx) return;
            const setCanvasSize = {
                "DynamicBackground.useEffect.setCanvasSize": ()=>{
                    canvas.width = window.innerWidth;
                    canvas.height = window.innerHeight;
                }
            }["DynamicBackground.useEffect.setCanvasSize"];
            setCanvasSize();
            window.addEventListener('resize', setCanvasSize);
            const particles = [];
            const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
            let isDarkMode = mediaQuery.matches;
            mediaQuery.addEventListener('change', {
                "DynamicBackground.useEffect": (e)=>{
                    isDarkMode = e.matches;
                }
            }["DynamicBackground.useEffect"]);
            const colorPalettes = {
                light: {
                    primary: '#6366F1',
                    accent: '#06B6D4',
                    secondary: '#8B5CF6',
                    gold: '#FBBF24',
                    particles: [
                        '#6366F1',
                        '#06B6D4',
                        '#8B5CF6',
                        '#FBBF24',
                        '#EC4899'
                    ],
                    bg: 'rgba(248, 250, 252, 0.7)',
                    ribbon: 'rgba(99, 102, 241, 0.15)'
                },
                dark: {
                    primary: '#818CF8',
                    accent: '#22D3EE',
                    secondary: '#A78BFA',
                    gold: '#FCD34D',
                    particles: [
                        '#818CF8',
                        '#22D3EE',
                        '#A78BFA',
                        '#FCD34D',
                        '#F472B6'
                    ],
                    bg: 'rgba(15, 23, 42, 0.85)',
                    ribbon: 'rgba(129, 140, 248, 0.2)'
                }
            };
            const createParticle = {
                "DynamicBackground.useEffect.createParticle": (x, y)=>{
                    const angle = Math.random() * Math.PI * 2;
                    const speed = Math.random() * 1 + 0.5;
                    return {
                        x: x ?? Math.random() * canvas.width,
                        y: y ?? Math.random() * canvas.height,
                        vx: Math.cos(angle) * speed,
                        vy: Math.sin(angle) * speed,
                        radius: Math.random() * 3 + 0.5,
                        color: isDarkMode ? colorPalettes.dark.particles[Math.floor(Math.random() * colorPalettes.dark.particles.length)] : colorPalettes.light.particles[Math.floor(Math.random() * colorPalettes.light.particles.length)],
                        opacity: Math.random() * 0.6 + 0.2,
                        lifespan: Math.random() * 300 + 200,
                        age: 0,
                        type: Math.random() > 0.7 ? 'glow' : 'trail'
                    };
                }
            }["DynamicBackground.useEffect.createParticle"];
            for(let i = 0; i < 40; i++){
                particles.push(createParticle());
            }
            let time = 0;
            let mouseX = canvas.width / 2;
            let mouseY = canvas.height / 2;
            document.addEventListener('mousemove', {
                "DynamicBackground.useEffect": (e)=>{
                    mouseX = e.clientX;
                    mouseY = e.clientY;
                    if (Math.random() > 0.95 && particles.length < 80) {
                        particles.push(createParticle(mouseX + (Math.random() - 0.5) * 50, mouseY + (Math.random() - 0.5) * 50));
                    }
                }
            }["DynamicBackground.useEffect"]);
            const drawMorphingOrbital = {
                "DynamicBackground.useEffect.drawMorphingOrbital": (centerX, centerY, time, radius, color, opacity)=>{
                    ctx.save();
                    ctx.globalAlpha = opacity;
                    ctx.strokeStyle = color;
                    ctx.lineWidth = 2;
                    for(let i = 0; i < 3; i++){
                        ctx.beginPath();
                        const r = radius + i * 20;
                        const segments = 200;
                        for(let j = 0; j < segments; j++){
                            const angle = j / segments * Math.PI * 2;
                            const wave = Math.sin(time * 0.002 + angle * 2) * 10;
                            const x = centerX + Math.cos(angle + time * 0.0005) * (r + wave);
                            const y = centerY + Math.sin(angle + time * 0.0005) * (r + wave);
                            if (j === 0) ctx.moveTo(x, y);
                            else ctx.lineTo(x, y);
                        }
                        ctx.stroke();
                    }
                    ctx.restore();
                }
            }["DynamicBackground.useEffect.drawMorphingOrbital"];
            const drawFlowingRibbons = {
                "DynamicBackground.useEffect.drawFlowingRibbons": (time, palette)=>{
                    ctx.save();
                    for(let ribbonIdx = 0; ribbonIdx < 3; ribbonIdx++){
                        ctx.strokeStyle = isDarkMode ? colorPalettes.dark.particles[ribbonIdx % colorPalettes.dark.particles.length] : colorPalettes.light.particles[ribbonIdx % colorPalettes.light.particles.length];
                        ctx.globalAlpha = 0.15 + Math.sin(time * 0.001 + ribbonIdx) * 0.1;
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        const startY = canvas.height / 3 * (ribbonIdx + 1);
                        for(let x = 0; x < canvas.width; x += 5){
                            const y = startY + Math.sin((x + time * 0.3) * 0.01 + ribbonIdx) * 30 + Math.cos((x - time * 0.2) * 0.008) * 20;
                            if (x === 0) ctx.moveTo(x, y);
                            else ctx.lineTo(x, y);
                        }
                        ctx.stroke();
                    }
                    ctx.restore();
                }
            }["DynamicBackground.useEffect.drawFlowingRibbons"];
            const animate = {
                "DynamicBackground.useEffect.animate": ()=>{
                    time += 1;
                    const palette = isDarkMode ? colorPalettes.dark : colorPalettes.light;
                    ctx.fillStyle = palette.bg;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    const gradientOpacity = 0.3 + Math.sin(time * 0.0005) * 0.15;
                    const bgGradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
                    if (isDarkMode) {
                        bgGradient.addColorStop(0, `rgba(30, 41, 82, ${gradientOpacity * 0.2})`);
                        bgGradient.addColorStop(0.5, `rgba(25, 35, 70, ${gradientOpacity * 0.15})`);
                        bgGradient.addColorStop(1, `rgba(20, 30, 60, ${gradientOpacity * 0.2})`);
                    } else {
                        bgGradient.addColorStop(0, `rgba(230, 240, 255, ${gradientOpacity * 0.15})`);
                        bgGradient.addColorStop(0.5, `rgba(240, 245, 255, ${gradientOpacity * 0.1})`);
                        bgGradient.addColorStop(1, `rgba(225, 235, 250, ${gradientOpacity * 0.15})`);
                    }
                    ctx.fillStyle = bgGradient;
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    drawFlowingRibbons(time, palette);
                    drawMorphingOrbital(canvas.width * 0.2, canvas.height * 0.3, time, 80, palette.accent, 0.2 + Math.sin(time * 0.0008) * 0.1);
                    drawMorphingOrbital(canvas.width * 0.8, canvas.height * 0.7, time, 100, palette.secondary, 0.15 + Math.cos(time * 0.0007) * 0.08);
                    drawMorphingOrbital(canvas.width * 0.5, canvas.height * 0.5, time, 120, palette.primary, 0.1 + Math.sin(time * 0.0006) * 0.06);
                    for(let i = particles.length - 1; i >= 0; i--){
                        const p = particles[i];
                        p.age += 1;
                        const progress = p.age / p.lifespan;
                        p.opacity *= 0.98;
                        p.vx *= 0.95;
                        p.vy *= 0.95;
                        p.x += p.vx;
                        p.y += p.vy;
                        p.y -= 0.2;
                        if (p.x < -50) p.x = canvas.width + 50;
                        if (p.x > canvas.width + 50) p.x = -50;
                        if (p.y < -50) p.y = canvas.height + 50;
                        if (p.y > canvas.height + 50) p.y = -50;
                        ctx.save();
                        ctx.globalAlpha = p.opacity * (1 - progress * 0.5);
                        ctx.fillStyle = p.color;
                        if (p.type === 'glow') {
                            const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
                            gradient.addColorStop(0, p.color);
                            gradient.addColorStop(1, `${p.color}00`);
                            ctx.fillStyle = gradient;
                            ctx.beginPath();
                            ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
                            ctx.fill();
                        } else {
                            ctx.beginPath();
                            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                            ctx.fill();
                        }
                        ctx.restore();
                        if (p.age > p.lifespan) {
                            particles.splice(i, 1);
                        }
                    }
                    if (particles.length < 50 && Math.random() > 0.7) {
                        particles.push(createParticle());
                    }
                    requestAnimationFrame(animate);
                }
            }["DynamicBackground.useEffect.animate"];
            animate();
            return ({
                "DynamicBackground.useEffect": ()=>{
                    window.removeEventListener('resize', setCanvasSize);
                }
            })["DynamicBackground.useEffect"];
        }
    }["DynamicBackground.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
        ref: canvasRef,
        className: "fixed inset-0 -z-50",
        style: {
            background: 'transparent'
        }
    }, void 0, false, {
        fileName: "[project]/components/dynamic-background.tsx",
        lineNumber: 232,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
_s(DynamicBackground, "UJgi7ynoup7eqypjnwyX/s32POg=");
_c = DynamicBackground;
var _c;
__turbopack_context__.k.register(_c, "DynamicBackground");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=components_523e289e._.js.map