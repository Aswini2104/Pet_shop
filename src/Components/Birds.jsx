import bird1 from "./birds/b1.jpg";
import bird2 from "./birds/b2.jpg";
import bird3 from "./birds/b3.jpg";
import bird4 from "./birds/b4.jpg";
import bird5 from "./birds/b5.jpg";
import bird6 from "./birds/b6.jpg";
import bird7 from "./birds/b7.jpg";
import bird8 from "./birds/b8.jpg";
import bird9 from "./birds/b9.jpg";
import bird10 from "./birds/b10.jpg";
import bird11 from "./birds/b11.jpg";
import bird12 from "./birds/b12.jpg";
import "./all.css";

function Birds() {

  const birds = [
    bird1, bird2, bird3, bird4, bird5,
    bird6, bird7, bird8, bird9, bird10,bird11, bird12
  ];

  return (
    <div className="container py-5">

      <h1 className="text-center mb-4 section-title">Birds</h1>

      <div className="row">

        {birds.map((bird, index) => (

          <div className="col-md-4 mb-4" key={index}>

            <div className="card">

    <img
        src={bird}
        className="card-img-top"
        alt="bird"
    />

    <div className="card-body">

        <h5>Bird {index + 1}</h5>

        <p>Beautiful and colorful companions</p>

    </div>

</div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Birds;

