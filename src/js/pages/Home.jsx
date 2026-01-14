import useGlobalReducer from "../context/AppContext.jsx";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CardsGen } from "../components/Cardsgen.jsx";

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();
  
  async function fetchData() {
    const promiseFetch = store.fetchList.map(item => fetch(`${store.url}${item}`).then(resp => resp.json()));
    const data = await Promise.all(promiseFetch);
    await dispatch({type:`set-films`, payload: data[0].result});
    await dispatch({type:`set-people`, payload: data[1].results});
    await dispatch({type:`set-planets`, payload: data[2].results});
    await dispatch({type:`set-vehicles`, payload: data[3].results});
  }

  

  useEffect(() => {
    fetchData();
  }, [])

  return (
    <div>
      <div className="container mb-3">
        <h2>Films</h2>
      </div>
      <div className="container mx-auto mb-3">
        <CardsGen thing="films"/>
      </div>
      <div className="container mb-3">
        <h2>People</h2>
      </div>
      <div className="container mx-auto mb-3">
        <CardsGen thing="people"/>
      </div>  
      <div className="container mb-3">
        <h2>Planets</h2>
      </div>
      <div className="container mx-auto mb-3 ">
        <CardsGen thing="planets"/>
      </div>
      <div className="container mb-3">
        <h2>Vehicles</h2>
      </div>
      <div className="container mx-auto mb-5">
        <CardsGen thing="vehicles"/>
      </div>
    </div>
  );
};