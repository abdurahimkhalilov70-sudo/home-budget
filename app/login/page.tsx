"use client"

import { useState } from "react"
import { supabase } from "../../lib/supabase"

export default function LoginPage() {

const [email, setEmail] = useState("")
const [password, setPassword] = useState("")

async function signIn(e:any) {

e.preventDefault()

const { error } = await supabase.auth.signInWithPassword({
email,
password,
})

if (error) {
alert(error.message)
} else {
window.location.href = "/"
}

}

async function signUp() {

const { error } = await supabase.auth.signUp({
email,
password,
})

if (error) {
alert(error.message)
} else {
alert("Пользователь создан")
}

}

return (

<main style={{padding:"40px",fontFamily:"Arial"}}>

<h1>Вход / Регистрация</h1>

<form
onSubmit={signIn}
style={{
display:"flex",
flexDirection:"column",
width:"300px",
gap:"10px"
}}
>

<input
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Пароль"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<button
style={{
background:"green",
color:"white",
padding:"10px",
border:"none"
}}
>

Войти

</button>

</form>

<button
onClick={signUp}
style={{
marginTop:"10px",
background:"blue",
color:"white",
padding:"10px",
border:"none"
}}
>

Регистрация

</button>

</main>

)

}