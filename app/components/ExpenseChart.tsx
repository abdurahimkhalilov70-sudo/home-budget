"use client"

import { Pie } from "react-chartjs-2"
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js"

ChartJS.register(ArcElement, Tooltip, Legend)

export default function ExpenseChart({ expenses }: any) {

  const categoryTotals: any = {}

  expenses.forEach((item: any) => {
    const cat = item.category
    const amount = Number(item.amount)

    categoryTotals[cat] = (categoryTotals[cat] || 0) + amount
  })

  const data = {
    labels: Object.keys(categoryTotals),
    datasets: [
      {
        data: Object.values(categoryTotals),
        backgroundColor: [
          "#ff6384",
          "#36a2eb",
          "#ffce56",
          "#4bc0c0",
        ],
      },
    ],
  }

  return (
    <div style={{ width: "400px", marginTop: "40px" }}>
      <h3>График расходов</h3>
      <Pie data={data} />
    </div>
  )
}