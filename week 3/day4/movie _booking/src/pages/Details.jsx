import { useParams, Link } from "react-router-dom";
import destinations from "../data/destinationData";


function Details(){

const {id}=useParams();

const place = destinations.find(
(item)=>item.id === Number(id)
);


return(

<div className="details">


<img 
src={place.image} 
alt={place.name}
/>


<h1>{place.name}</h1>

<h2>
Package Price: {place.price}
</h2>


<p>
{place.description}
</p>


<Link to="/booking">

<button>
Book Now
</button>

</Link>


</div>

)

}


export default Details;