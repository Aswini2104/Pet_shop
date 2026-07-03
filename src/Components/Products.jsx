import d1 from "./Dogproducts/dogbed.jpg";
import d2 from "./Dogproducts/dogcollar.jpg";
import d3 from "./Dogproducts/dogfood.jpg";
import d4 from "./Dogproducts/dogleash.jpg";
import d5 from "./Dogproducts/dogtoy.jpg";

import c1 from "./Catproducts/catbed.jpg";
import c2 from "./Catproducts/catfood.jpg";
import c3 from "./Catproducts/cattoy.jpg";

import b1 from "./Birdproducts/birdcage.jpg";
import b2 from "./Birdproducts/birdfood.jpg";
import "./Products.css";

function Products() {

const dogs = [d1,d2,d3,d4,d5];
const cats = [c1,c2,c3];
const birds = [b1,b2];

return(
<div className="products-page">
<div className="container py-5">

<h1 className="text-center mb-5 section-title">
Products
</h1>

{/* Dog Products */}

<h2 className="mb-4">
Dog Products
</h2>

<div className="row">

{dogs.map((dog,index)=>(

<div className="col-md-4 mb-4" key={index}>

<div className="card">

<img
src={dog}
className="card-img-top"
alt="Dog Product"
/>

<div className="card-body">

<h5>Dog Product {index+1}</h5>

<p>Healthy and useful products for dogs.</p>

</div>

</div>

</div>

))}

</div>


{/* Cat Products */}

<h2 className="mb-4 mt-5">
Cat Products
</h2>

<div className="row">

{cats.map((cat,index)=>(

<div className="col-md-4 mb-4" key={index}>

<div className="card">

<img
src={cat}
className="card-img-top"
alt="Cat Product"
/>

<div className="card-body">

<h5>Cat Product {index+1}</h5>

<p>Cute and comfortable products for cats.</p>

</div>

</div>

</div>

))}

</div>


{/* Bird Products */}

<h2 className="mb-4 mt-5">
Bird Products
</h2>

<div className="row">

{birds.map((bird,index)=>(

<div className="col-md-4 mb-4" key={index}>

<div className="card">

<img
src={bird}
className="card-img-top"
alt="Bird Product"
/>

<div className="card-body">

<h5>Bird Product {index+1}</h5>

<p>Beautiful accessories and food for birds.</p>

</div>

</div>

</div>

))}

</div>

</div>
</div>
)

}

export default Products;