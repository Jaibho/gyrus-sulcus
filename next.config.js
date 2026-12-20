/** @type {import('next').NextConfig} */
const nextConfig = {
  // /api/mcqs reads this file at runtime, so ship it with the function.
  outputFileTracingIncludes: { '/api/mcqs': ['./public/data/mcqs.json'], '/tests/**': ['./public/data/mcqs.json'], '/api/quiz-day/**': ['./public/data/mcqs.json'], '/api/quiz-days': ['./public/data/mcqs.json'], '/sitemap.xml': ['./public/data/*.json', './src/data/downloads/*.json', './src/data/practice/**/*.json'] },
  async redirects() {
    return [{ source: '/notes', destination: '/downloads', permanent: true }]
  },
  images: {
    domains: ['nwzoruewmarehspjkegs.supabase.co'],
  },
}

module.exports = nextConfig
