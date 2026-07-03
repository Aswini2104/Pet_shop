import cat1 from "./cats/c1.jpg";
import cat2 from "./cats/c2.jpg";
import cat3 from "./cats/c3.jpg";
import cat4 from "./cats/c4.jpg";
import cat5 from "./cats/c5.jpg";
import cat6 from "./cats/c6.jpg";
import cat7 from "./cats/c7.jpg";
import cat8 from "./cats/c8.jpg";
import cat9 from "./cats/c9.jpg";
import cat10 from "./cats/c10.jpg";
import cat11 from "./cats/c11.jpg";
import cat12 from "./cats/c12.jpg";
import "./all.css";

function Cats() {

  const cats = [
    cat1,
    cat2,
    cat3,
    cat4,
    cat5,
    cat6,
    cat7,
    cat8,
    cat9,
    cat10,
    cat11,
    cat12
  ];

  return (
    <div className="container py-5">

      <h1 className="text-center mb-4 section-title">
        Cats
      </h1>

      <div className="row">

        {cats.map((cat, index) => (

          <div className="col-md-4 mb-4" key={index}>

            <div className="card">

              <img
                src={cat}
                className="card-img-top"
                alt={`Cat ${index + 1}`}
              />

              <div className="card-body">
                <h5>Cat {index + 1}</h5>
                <p>Cute and playful</p>
              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Cats;