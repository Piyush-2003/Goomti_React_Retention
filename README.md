# Goomti Retention Dashboard — React App

Interactive customer retention analysis and re-engagement 
revenue calculator built with React, using real customer 
data from Goomti Restaurant.

## 🔗 Live Demo
[View Retention Dashboard](https://goomti-react-retention.vercel.app/)

## Features
- **Interactive calculator** — 3 sliders update revenue 
  projections in real time with zero page reload
- **Donut chart** — visual 87%/13% repeat vs one-time split
- **Retention model** — bar chart showing revenue at 
  different return rates (5% to 30%)
- **Industry benchmark table** — Goomti vs casual dining 
  averages across 4 key metrics
- **Historical orders** — Jan–Mar 2026 delivery vs pickup trend
- **Dynamic insights** — insight boxes update automatically 
  as you adjust the sliders

## Key Finding
87% of customers never returned. Winning back just 10% of 
108 dormant customers generates £487/month at zero 
acquisition cost.

## The Calculator
Users can adjust 3 variables:
- % of dormant customers returning (1–50%)
- Average order value (£20–£80)
- Size of dormant customer pool (50–200)

Revenue projection updates instantly using React state — 
no button click required.

## New React Concepts (vs previous projects)
- **useState for interactive UI** — sliders control 3 
  separate state values simultaneously
- **Derived calculations** — revenue and customer count 
  calculated automatically from state on every render
- **No data loading needed** — all values hardcoded from 
  real business analysis (customer data was summary-level, 
  not row-level)
- **PieChart** — first use of Recharts PieChart component

## Tech Stack
React · Recharts · JavaScript · CSS-in-JS

## Part of
This is Project 4 of the Goomti React Analytics Portfolio.

| Project | Link |
|---|---|
| 1. Interactive Dashboard | [view](https://goomti-react-dashboard-ihxd.vercel.app) |
| 2. Menu Explorer | [view](https://goomti-react-menu-explorer-wx9w.vercel.app) |
| 3. Sales Tracker | [view](https://goomti-react-sales-tracker-a728.vercel.app) |
| 4. Retention Dashboard | [view](https://goomti-react-retention.vercel.app) |

Full portfolio: [github.com/Piyush-2003](https://github.com/Piyush-2003)
