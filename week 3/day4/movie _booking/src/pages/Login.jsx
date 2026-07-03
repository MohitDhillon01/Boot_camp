import {useState} from "react";


function Login(){


const [email,setEmail]=useState("");



function login(e){

e.preventDefault();

localStorage.setItem(
"user",
email
);


alert("Login Successful");


}



return(

<div className="login">


<h1>
Login
</h1>


<form onSubmit={login}>


<input

type="email"

placeholder="Email"

onChange={(e)=>setEmail(e.target.value)}

/>


<input

type="password"

placeholder="Password"

/>


<button>
Login
</button>


</form>


</div>

)


}


export default Login;