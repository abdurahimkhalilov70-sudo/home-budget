"use client"

import { Line } from "react-chartjs-2"
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
PointElement,
LineElement,
Tooltip,
Legend
} from "chart.js"

ChartJS.register(
CategoryScale,
LinearScale,
PointElement,
LineElement,
Tooltip,
Legend
)

export default function MonthlyChart({ expenses }: any) {

const monthlyTotals: any = {}

expenses.forEach((item: any) => {

const date = new Date(item.created_at)

const month = date.toLocaleString("ru-RU", {
month: "short",
year: "numeric"
})

if (!monthlyTotals[month]) {
monthlyTotals[month] = 0
}

if (item.type === "expense") {
monthlyTotals[month] += Number(item.amount)
}

})

const data = {
labels: Object.keys(monthlyTotals),
datasets: [
{
label: "Расходы по месяцам",
data: Object.values(monthlyTotals),
borderColor: "#36a2eb",
backgroundColor: "#36a2eb",
}
],
}

return (
<div style={{ width: "600px", marginTop: "40px" }}>
<h3>Расходы по месяцам</h3>
<Line data={data} />
</div>
)

}