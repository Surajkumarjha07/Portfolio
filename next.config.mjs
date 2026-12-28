/** @type {import('next').NextConfig} */
const nextConfig = {
    // the site is one page now; keep old links working
    async redirects() {
        return [
            { source: '/home', destination: '/', permanent: false },
            { source: '/work', destination: '/#work', permanent: false },
            { source: '/resume', destination: '/#experience', permanent: false },
            { source: '/services', destination: '/#skills', permanent: false },
            { source: '/contact', destination: '/#contact', permanent: false },
        ];
    },
};

export default nextConfig;
