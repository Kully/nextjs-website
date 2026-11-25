export type CaseStudy = {
  slug: string
  title: string
  company: string
  industry: string
  year: number
  preview: string
  image: string
  video: string
}

const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "finding-the-worst-actors",
    title: "Anomaly Detection Finding the worst actors across a solar fleet",
    company: "TrendLine",
    industry: "Renewable Energy",
    year: 2026,
    preview:
      "Learn about how we helped site engineers more quickly identify anomalies in their turbines, inverters, combiners, and weather stations. The team have since reported 35+ performance issues, resulting in more than $100,000 USD of identified issues.",
    image: "/images/portfolio/case-ai2.png",
    video: "/images/portfolio/solar-app.mp4",
  },
  {
    slug: "metabolomic-scenarios",
    title: "Metabolomic scenarios for scientists and researchers",
    company: "General Metabolics",
    industry: "Techbio",
    year: 2023,
    preview:
      "Learn about how we built a scientific tool to allow researchers to run their own analyses on metabolomic data. The tool today is still actively maintained and used by leading academic and BioPharma institutions.",
    image: "/images/portfolio/case-diff_analysis.png",
    video: "/images/portfolio/gmet-app.mp4",
  },
  {
    slug: "1000-images-ucsd",
    title: "1000 Images in a Dash",
    company: "UCSD",
    industry: "3D Printing",
    year: 2021,
    preview:
      "Learn how quickly developed a prototype for a USCD grad to scrub through thousands of 3D printing images in an instant.",
    image: "/images/portfolio/ucsd.png",
    video: "/images/portfolio/ucsd-web.mp4",
  },
  {
    slug: "mvp-for-google",
    title: "The Interventions Dashboard",
    company: "Google",
    industry: "Public Health",
    year: 2020,
    preview:
      "Learn how we rebuild an existing R-Shiny app from the group up using Dash Enterprise. The app sets the foundation for researchers to run custom non-pharmaceutical interventions on the dynamics of COVID-19.",
    image: "/images/portfolio/a-covid-app.png",
    video: "/images/portfolio/covid-app-cut.mp4",
  },
]

export const caseStudies = CASE_STUDIES.toSorted((a, b) => b.year - a.year)
