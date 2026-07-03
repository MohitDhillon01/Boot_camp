import {Link} from "react-router-dom";


function DestinationCard({place}){


return(

<div className="card">

<img src={place.image}/>

<h2>{place.name}</h2>

<p>{place.price}</p>

<Link to={`/details/${place.id}`}>
View Details
</Link>


</div>

)

}


export default DestinationCard;