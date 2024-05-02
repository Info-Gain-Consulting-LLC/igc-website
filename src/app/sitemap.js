import solutionsData from "./data/solutions.json"

export default function sitemap() {
    const WEBSITE_HOST_URL = process.env.SITE_URL || 'https://igc.co.ke';
    const solutionsContent = solutionsData.solutions;
    const solutions = solutionsContent.map(({id, date})=>({
        url: `${WEBSITE_HOST_URL}/solutions/${id}`,
        lastModified: date,
        changeFrequency: 'daily',
    }))
    const routes = ['','/solutions', '/privacypolicy'].map((route)=>({
        url: `${WEBSITE_HOST_URL}${route}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'daily',
    }))
    return [...routes, ...solutions]
  }