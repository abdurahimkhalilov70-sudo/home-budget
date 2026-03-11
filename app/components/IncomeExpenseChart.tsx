"use client"

import { Bar } from "react-chartjs-2"
import {
Chart as ChartJS,
CategoryScale,
LinearScale,
BarElement,
Tooltip,
Legend
} from "chart.js"

ChartJS.register(
CategoryScale,
LinearScale,
BarElement,
Tooltip,
Legend
)

export default function IncomeExpenseChart({ expenses }: any) {

let income = 0
let expense = 0

expenses.forEach((item: any) => {

if (item.type === "income") {
income += Number(item.amount)
} else {
expense += Number(item.amount)
}

})

const data = {
labels: ["Доходы", "Расходы"],
datasets: [
{
label: "Сумма",
data: [income, expense],
backgroundColor: ["#4caf50", "#f44336"],
}
],
}

return (
<div style={{ width: "500px", marginTop: "40px" }}>
<h3>Доходы vs Расходы</h3>
<Bar data={data} />
</div>
)

}