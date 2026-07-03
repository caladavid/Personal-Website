/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
        return [
            {
                source: "/llms.txt",
                destination: "/api/llms",
            },
        ]
    },
}

module.exports = nextConfig
