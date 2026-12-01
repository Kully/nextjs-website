---
title: The Interventions Dashboard
text-preview: Learn how we rebuild an existing R-Shiny app from the group up using Dash Enterprise. The app sets the foundation for researchers to run custom non-pharmaceutical interventions on the dynamics of COVID-19.
image-preview: public/images/portfolio/a-covid-app.png
video-preview: public/images/portfolio/covid-app-cut.mp4
page-url: mvp-for-google
year: 2020
company: Google
industry: Public Health
tags:
  - developer
  - mvp
  - dash enterprise
  - python
---


### Context

The [Interventions Dashboard](https://covid-dash-app-jysr.onrender.com/) we built is an MVP we put together for Google in 2020. Under tight time constraints (3-4 weeks), we managed to complete our objective: successfully reproduce an R-Shiny dashboard, strictly using the tools of Plotly and Dash!

This Web App is coded in Python and is leveraging both the open-source [Dash](https://dash.plotly.com/) library and the [Dash Design Kit](https://plotly.com/dash/design-kit/), Plotly’s Enterprise solution.

### What we did

The original app, which is part of a broader project consisting of many dashboards and predictive models, focuses on _“[USA] state and county-level insight into the dynamics of COVID-19 regarding hospital capacity, PPE, and non-pharmaceutical interventions”_ [1]. Due to our scope and rapid development time, we agreed to only use mock data and limit user selection to only 3 states: California, New York, and Washington.

## The Result

And after many long days, a couple feedback sessions with the team, and one "memorable" all-nighter, it was complete!


### References
[1] - Sourced from the description of the [c19-modeling-tools GitHub Repo](https://github.com/c19hcc/c19-modeling-tools/)
