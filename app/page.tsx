
"use client"

import { useEffect, useState } from "react"
import { supabase } from "../lib/supabase"
import ExpenseChart from "./components/ExpenseChart"
import IncomeExpenseChart from "./components/IncomeExpenseChart"
import MonthlyChart from "./components/MonthlyChart"

export default function Home() {

const [type, setType] = useState("expense")
const [category, setCategory] = useState("продукты")
const [amount, setAmount] = useState("")
const [comment, setComment] = useState("")
const [expenses, setExpenses] = useState<any[]>([])
const [balance, setBalance] = useState(0)

async function loadExpenses() {

const { data: { user } } = await supabase.auth.getUser()

const { data } = await supabase
.from("transactions")
.select("*")
.eq("user_id", user?.id)
.order("created_at", { ascending: false })

if (data) {

setExpenses(data)

const total = data.reduce((sum, item) => {

if (item.type === "income") {
return sum + Number(item.amount)
}

return sum - Number(item.amount)

}, 0)

setBalance(total)

}

}

useEffect(() => {
loadExpenses()
}, [])

async function saveExpense(e:any) {

e.preventDefault()

const { data: { user } } = await supabase.auth.getUser()

const { error } = await supabase
.from("transactions")
.insert([
{
type,
category,
amount,
comment,
user_id: user?.id
}
])

if (!error) {

setAmount("")
setComment("")

loadExpenses()

}

}

async function deleteExpense(id:number) {

await supabase
.from("transactions")
.delete()
.eq("id", id)

loadExpenses()

}

return (

<main style={{padding:"40px",fontFamily:"Arial"}}>

<h1>Home Budget</h1>

<h2>Баланс: {balance}</h2>

<h3>Добавить операцию</h3>

<form
onSubmit={saveExpense}
style={{
display:"flex",
flexDirection:"column",
width:"300px",
gap:"10px"
}}
>

<select
value={type}
onChange={(e)=>setType(e.target.value)}
>
<option value="expense">Расход</option>
<option value="income">Доход</option>
</select>

<select
value={category}
onChange={(e)=>setCategory(e.target.value)}
>
<option>продукты</option>
<option>транспорт</option>
<option>коммунальные</option>
<option>развлечения</option>
</select>

<input
type="number"
placeholder="Сумма"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
/>

<input
placeholder="Комментарий"
value={comment}
onChange={(e)=>setComment(e.target.value)}
/>

<button
style={{
background:"red",
color:"white",
padding:"10px",
border:"none"
}}
>
Сохранить
</button>

</form>

<h3 style={{marginTop:"40px"}}>История операций</h3>

<ul>

{expenses.map((item)=>(
<li key={item.id}>

<button onClick={()=>deleteExpense(item.id)}>
❌
</button>

{item.type === "income" ? "💰" : "💸"}

{item.category} — {item.amount} — {item.comment}

</li>
))}

</ul>

<ExpenseChart expenses={expenses} />

<IncomeExpenseChart expenses={expenses} />

<MonthlyChart expenses={expenses} />

</main>

)

}
