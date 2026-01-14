import useGlobalReducer from "../context/AppContext.jsx";


export const Footer = () => {
	const { store, dispatch } = useGlobalReducer();

	const printFavorites = () => {
		if (store.favorites.length <= 0) {
			return <li className="dropdown-item">You have no favorites</li>
		}
		return store.favorites.map((item, index) => <li key={index} className="dropdown-item d-flex align-items-center justify-content-start">
			<p>{item}</p> 
			<btn className="btn ms-auto delete-btn" onClick={() => {deleteFavorites(item)}}>x</btn></li>)
	}

	const deleteFavorites = (item) => {
		dispatch({type:"delete-favorites", payload: item})
	}

	return (
		<footer className="fixed-bottom footer text-end">
		<div className="dropup-center dropup me-5 mb-2">
			<button className="btn favorites-button dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
				Favorites
			</button>
			<ul className="dropdown-menu">
				{printFavorites()}
			</ul>
		</div>
	</footer>
	)
};