import {useState} from "react";


function Booking(){


const [form,setForm]=useState({

name:"",
email:"",
date:""

});


function handleChange(e){

setForm({
...form,
[e.target.name]:e.target.value
})

}


function submitBooking(e){

e.preventDefault();


localStorage.setItem(
"booking",
JSON.stringify(form)
);


alert("Booking Successful!");

}



return(

<div className="booking">


<h1>
Book Your Trip
</h1>


<form onSubmit={submitBooking}>


<input

name="name"

placeholder="Enter Name"

onChange={handleChange}

/>



<input

name="email"

placeholder="Enter Email"

onChange={handleChange}

/>



<input

type="date"

name="date"

onChange={handleChange}

/>



<button>
Submit Booking
</button>


</form>


</div>

)


}


export default Booking;