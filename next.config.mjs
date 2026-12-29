/** @type {import('next').NextConfig} */
const nextConfig = {
    // the site is one page now; keep old links working
    async redirects() {
        return [
            { source: '/home', destination: '/', permanent: true },
            { source: '/work', destination: '/#work', permanent: true },
            { source: '/resume', destination: '/#experience', permanent: true },
            { source: '/Resume.pdf', destination: '/SurajResume.pdf', permanent: true },
            { source: '/services', destination: '/#skills', permanent: true },
            { source: '/contact', destination: '/#contact', permanent: true },
        ];
    },
};

export default nextConfig;
