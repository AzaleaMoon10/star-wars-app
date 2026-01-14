import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import useGlobalReducer from "../context/AppContext.jsx";

export const Details = () => {
  const { category, uid } = useParams();
  const { dispatch, store } = useGlobalReducer();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`https://www.swapi.tech/api/${category}/${uid}`)
      .then(resp => resp.json())
      .then(data => setItem(data.result))
  }, [category, uid]);

   if (!item) return <p>Loading...</p>;

  const renderCategoryDetails = () => {
    switch (category) {

      case "films":
        return (
          <div className="col">
            <h1>{item.properties.title}</h1>
            <ul className="fs-5">
              <li><span>Episode ID:</span> {item.properties.episode_id}</li>
              <li><span>Director:</span> {item.properties.director}</li>
              <li><span>Producer:</span> {item.properties.producer}</li>
              <li><span>Release date:</span> {item.properties.release_date}</li>
            </ul>
            <div className="d-flex justify-content-center">
                <button className="details-fav-btn btn"onClick={addToFavorites}>Add favorite</button>
            </div>
          </div>
        );

      case "people":
        return (
          <div className="col">
            <h1>{item.properties.name}</h1>
            <ul className="fs-5">
              <li><span>Gender:</span> {item.properties.gender}</li>
              <li><span>Skin color:</span> {item.properties.skin_color}</li>
              <li><span>Hair color:</span> {item.properties.hair_color}</li>
              <li><span>Height:</span> {item.properties.height}</li>
              <li><span>Eye color:</span> {item.properties.eye_color}</li>
              <li><span>Mass:</span> {item.properties.mass}</li>
              <li><span>Birth year:</span> {item.properties.birth_year}</li>
            </ul>
            <div className="d-flex justify-content-center">
                <button className="details-fav-btn btn"onClick={addToFavorites}>Add favorite</button>
            </div>
          </div>
        );

      case "planets":
        return (
          <div className="col">
            <h1>{item.properties.name}</h1>
            <ul className="fs-5">
              <li><span>climate:</span> {item.properties.climate}</li>
              <li><span>Surface water:</span> {item.properties.surface_water}</li>
              <li><span>Diameter:</span> {item.properties.diameter}</li>
              <li><span>Rotation period:</span> {item.properties.rotation_period}</li>
              <li><span>Terrain:</span> {item.properties.terrain}</li>
              <li><span>Gravity:</span> {item.properties.gravity}</li>
              <li><span>Orbital period:</span> {item.properties.orbital_period}</li>
              <li><span>Population:</span> {item.properties.population}</li>
            </ul>
            <div className="d-flex justify-content-center">
                <button className="details-fav-btn btn"onClick={addToFavorites}>Add favorite</button>
            </div>
          </div>
        );

      case "vehicles":
        return (
          <div className="col">
            <h1>{item.properties.name}</h1>
            <ul className="fs-5">
              <li><span>consumables:</span> {item.properties.consumables}</li>
              <li><span>cargo_capacity:</span> {item.properties.cargo_capacity}</li>
              <li><span>passengers:</span> {item.properties.passengers}</li>
              <li><span>max_atmosphering_speed:</span> {item.properties.max_atmosphering_speed}</li>
              <li><span>crew:</span> {item.properties.crew}</li>
              <li><span>length:</span> {item.properties.length}</li>
              <li><span>model:</span> {item.properties.model}</li>
              <li><span>cost_in_credits:</span> {item.properties.cost_in_credits}</li>
              <li><span>manufacturer:</span> {item.properties.manufacturer}</li>
              <li><span>vehicle_class:</span> {item.properties.vehicle_class}</li>
              <li><span>pilots:</span> {item.properties.pilots}</li>
            </ul>
            <div className="d-flex justify-content-center">
                <button className="details-fav-btn btn"onClick={addToFavorites}>Add favorite</button>
            </div>
          </div>
        );
      default:
        return <p>Nope.</p>;
    }
  };

  const addToFavorites = () => {
    const name = item.properties.name || item.properties.title;
    if (store.favorites.includes(name)) {
            return;
        } 
    dispatch({type: "set-favorites", payload: [...store.favorites, name]})
  };

  return (
    <div className="container position-absolute top-50 start-50 translate-middle details-card">
      <div className="row align-items-center">
        <div className="col-md-4 text-center">
          <img
            src={`https://raw.githubusercontent.com/tbone849/star-wars-guide/refs/heads/master/build/assets/img/${category === "people" ? "characters" : category
              }/${uid}.jpg`}
            className="img-fluid details-img"
          />
        </div>
        {renderCategoryDetails()}
      </div>
    </div>
  );
};

export default Details;
