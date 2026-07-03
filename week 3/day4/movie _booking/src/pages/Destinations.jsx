import destinations from "../data/destinationData";
import DestinationCard from "../components/DestinationCard";


function Destinations(){


return(

<div>

<h1>
Popular Destinations
</h1>


<div className="container">


{
destinations.map((place)=>(
<DestinationCard 
key={place.id}
place={place}
/>
))
}


</div>


</div>

)

}


export default Destinations;