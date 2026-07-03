import Dogs from "./Dogs";
import Cats from "./Cats";
import Birds from "./Birds";
import "./Pets.css";
export default function Pets() {
  return (
    <div className="pets-page">
      <h1 className="text-center section-title">Pets</h1>
      <p style={{textAlign:"center"}}>Discover our adorable pets!</p>
      <Dogs/>
      <Cats/>
      <Birds/>
    </div>
  );
}