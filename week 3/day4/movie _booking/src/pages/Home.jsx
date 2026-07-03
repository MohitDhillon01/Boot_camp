import {Link} from "react-router-dom";


function Home(){

return(

<div className="hero">

<h1>
Explore The World With TravelGo
</h1>

<p>
Book your dream vacation easily
</p>


<Link to="/destinations">

<button>
Explore Now
</button>

</Link>


</div>

)

}


export default Home;