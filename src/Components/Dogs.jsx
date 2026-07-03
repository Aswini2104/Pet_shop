import dog1 from "./dogs/d1.jpg";
import dog2 from "./dogs/d2.jpg";
import dog3 from "./dogs/d3.jpg";
import dog4 from "./dogs/d4.jpg";
import dog5 from "./dogs/d5.jpg";
import dog6 from "./dogs/d6.jpg";
import dog7 from "./dogs/d7.jpg";
import dog8 from "./dogs/d8.jpg";
import dog9 from "./dogs/d9.jpg";
import dog10 from "./dogs/d10.jpg";
import dog11 from "./dogs/d11.jpg";
import dog12 from "./dogs/d12.jpg";
import "./all.css";
function Dogs() {

  const dogs = [
    dog1,
    dog2,
    dog3,
    dog4,
    dog5,
    dog6,
    dog7,
    dog8,
    dog9,
    dog10,
    dog11,
    dog12
  ];

  return (
    <div className="container py-5">

      <h1 className="text-center mb-4 section-title">
        Dogs
      </h1>

      <div className="row">

        {dogs.map((dog, index) => (

          <div className="col-md-4 mb-4" key={index}>

            <div className="card">

              <img
                src={dog}
                className="card-img-top"
                alt={`Dog ${index + 1}`}
              />

              <div className="card-body">
                <h5>Dog {index + 1}</h5>
                <p>Cute companion</p>
              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dogs;



