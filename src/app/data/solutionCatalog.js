// Shared by the homepage overview and the full solutions catalogue.
export const solutionGroups = [
  {
    id: "operations",
    label: "Everyday operations",
    summary: "Cases, procurement, grants and service requests",
    title: "Bring your operations together.",
    description: "Less time moving information. More time moving work forward.",
    solutions: [
      { title: "Case management", slug: "casemanagementsolution", description: "Keep case information, documents and progress in one place, from intake through resolution." },
      { title: "Bid and contract management", slug: "bidandcontractsolution", description: "Bring structure to procurement, manage bids and keep track of contracts throughout their lifecycle." },
      { title: "Sub-delegation and grants", slug: "subdelegationandgrantssolution", description: "Connect grant processes, project activities and reporting with a solution built on Microsoft technology." },
      { title: "Service requests", slug: "servicerequestsolution", description: "Give employees a clear way to request services, follow progress and get the support they need." },
    ],
  },
  {
    id: "industry",
    label: "Industry-specific systems",
    summary: "Legal operations and cargo forwarding",
    title: "Built for the way you work.",
    description: "Purpose-built systems for the details your industry depends on.",
    solutions: [
      { title: "LawPro360", slug: "lawpro360", domain: "Legal operations", description: "Organize legal matters and automate the day-to-day workflows of law firms and legal departments." },
      { title: "CargoForward360", slug: "cargoforward360", domain: "Cargo and forwarding", description: "Coordinate cargo handling, simplify documentation and bring clearing and forwarding workflows together." },
    ],
  },
  {
    id: "foundations",
    label: "Stronger foundations",
    summary: "Business processes, ICT infrastructure and analytics",
    title: "Make your next move a better one.",
    description: "The infrastructure, insight and processes behind lasting change.",
    solutions: [
      { title: "Business process improvement", slug: "businessprocessimprovement", description: "Understand how work happens today, find the gaps and shape more effective processes for your team." },
      { title: "ICT infrastructure", slug: "ictinfrastructure", description: "Build the technology foundation your operations need, from data center setup to equipment installation." },
      { title: "Data analytics and visualization", slug: "dataanalyticsandvisualization", description: "Turn information into useful dashboards and reporting, so your team can see patterns and make informed decisions." },
    ],
  },
];
