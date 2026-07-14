// import {Link} from "react-router-dom";
// import "./Home.css";
// import cat from "./cat.jpg";
// import dog from "./dog.jpg";
// import bird from "./bird.jpg";
// function Home() {
//   return (
//     <div>
//       {/* Hero Section */}
//       <section className="hero-section text-center">
//         <h1>Welcome to PetShop</h1>
//         <p>Your one-stop destination for happy pets.</p>

//         <Link to="/products">
//     <button className="btn btn-primary">
//         Shop Now
//     </button>
// </Link>
//       </section>

//       {/* Featured Pets */}
//       <section className="container mt-5">
//         <h2 className="text-center mb-4">
//           Featured Pets
//         </h2>

//         <div className="row">

//           <div className="col-md-4">
//             <Link to="/dogs" className="text-decoration-none">
//               <div className="card">
//                 <img
//                   src={dog}
//                   className="card-img-top"
//                   alt="Dog"
//               />

//               <div className="card-body">
//                 <h5>Dogs</h5>
//                 <p>Friendly companions</p>
//               </div>
//             </div>
//             </Link>
//           </div>
          

//           <div className="col-md-4">
//             <Link to="/cats" className="text-decoration-none">
//               <div className="card">
//                 <img
//                   src={cat}
//                 className="card-img-top"
//                 alt="Cat"
//               />

//               <div className="card-body">
//                 <h5>Cats</h5>
//                 <p>Cute and playful</p>
//               </div>
//             </div>
//             </Link>
//           </div>
//           <div className="col-md-4">
//             <Link to="/birds" className="text-decoration-none">
//               <div className="card">
//                 <img
//                   src={bird}
//                   className="card-img-top"
//                 alt="Bird"
//               />

//               <div className="card-body">
//                 <h5>Birds</h5>
//                 <p>Beautiful companions</p>
//               </div>
//             </div>
//             </Link>
//           </div>
          

//         </div>
//       </section>
//     </div>
//   );
// }

// export default Home;

import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (

    <section className="hero-section">

      <div className="paw paw1">🐾</div>
      <div className="paw paw2">🐾</div>
      <div className="paw paw3">🐾</div>

      <div className="badge-box">
        🏠 Pets need a loving home
      </div>

      <h1>
        Find Your <span>Forever</span> Friend 🐾
      </h1>

      <p>
        Every pet here is waiting for a loving home.
        Browse our adorable animals and start your
        adoption journey today!
      </p>

      <Link to="/Pets">

        <button className="shop-btn">

          Shop Now

        </button>

      </Link>

    </section>

  );
}

export default Home;