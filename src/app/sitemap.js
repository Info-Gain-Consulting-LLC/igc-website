import solutionsData from "./data/solutions.json"
import jobsData from "./data/jobs.json"

export default function sitemap() {
    const WEBSITE_HOST_URL = process.env.SITE_URL || 'https://igc.co.ke';
    const solutionsContent = solutionsData.solutions;
    const solutions = solutionsContent.map(({id, date})=>({
        url: `${WEBSITE_HOST_URL}/solutions/${id}`,
        lastModified: date,
        changeFrequency: 'daily',
    }))
    const jobsContent = jobsData
    const jobs = jobsContent.map(({id, date})=>({
        url: `${WEBSITE_HOST_URL}/careers/${id}`,
        lastModified: date,
        changeFrequency: 'daily',
    }))
    const routes = [
        '',
        '/solutions',
        '/solutions/casemanagementsolution',
        '/solutions/bidandcontractsolution', 
        '/solutions/servicerequestsolution',
        '/solutions/subdelegationandgrantssolution',
        '/solutions/lawpro360',
        '/solutions/cargoforward360',
        '/solutions/ictinfrastructure',
        '/solutions/businessprocessimprovement',
        '/solutions/dataanalyticsandvisualization',
        '/casestudies',
        '/casestudies/ipoa',
        '/casestudies/mowassco',
        '/casestudies/kentrade',
        '/careers',
        '/privacypolicy'
    ]
    .map((route)=>({
        url: `${WEBSITE_HOST_URL}${route}`,
        lastModified: new Date().toISOString(),
        changeFrequency: 'daily',
    }))
    return [...routes, ...solutions, ...jobs]
  }