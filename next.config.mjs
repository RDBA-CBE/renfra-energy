/** @type {import('next').NextConfig} */
// import withPWA from 'next-pwa';

// const nextConfig = withPWA({
//     dest: 'public',
//     register: true,
//     skipWaiting: true,
// });

export default {
    output: "export",
    // distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
    trailingSlash: true,
    images: {
        unoptimized: true,
    },
};
