import useGlobalReducer from "../context/AppContext.jsx";
import { Link } from "react-router-dom";

export const CardsGen = (props) => {
    const { store, dispatch } = useGlobalReducer();
    const dataName = props.thing;

    const checkIfMovies = () => {
        if(dataName === "films") {
            return true
        }
        return false
    }

    const checkIfCharacter = () => {
        if(dataName ==="people") {
            return true
        }
        return false
    }

    const addToFavorites = (item) => {
        if (store.favorites.includes(item)) {
            return;
        } 
        dispatch({type: "set-favorites", payload: [...store.favorites, item]});
  };

    const renderCards = store[dataName].map((item) =>
        <div className="card mx-2 align-self-center" key={item.uid}>
            <img className="card-img object-fit-contain mt-2 mx-auto" src={`https://raw.githubusercontent.com/tbone849/star-wars-guide/refs/heads/master/build/assets/img/${checkIfCharacter() ? "characters" : dataName}/${item.uid}.jpg`} alt={`Image of ${checkIfMovies() ? item.properties.title : item.name}`}/>
            <div className="text-center card-body ">
                <h5 className="card-title">{checkIfMovies() ? item.properties.title : item.name}</h5>
            </div>
            <div className="card-footer text-center">
                <Link to={`/details/${dataName}/${item.uid}`} className=" btn">Details</Link>
                <button className="btn" onClick={() => {addToFavorites(checkIfMovies() ? item.properties.title : item.name)}}>Add favorite</button>
            </div>
        </div>
    )

    return (
        <div className="d-flex overflow-x-auto card-holder mb-5">
            {renderCards}
        </div>
    )
}