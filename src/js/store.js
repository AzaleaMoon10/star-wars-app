export const initialStore = () => {
  return {
    url: "https://www.swapi.tech/api/",
    favorites: [],
    films: [],
    people: [],
    planets: [],
    vehicles: [],
    fetchList: ["films", "people", "planets", "vehicles"],
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type) {
    case "set-favorites":
      return { ...store, favorites: action.payload };
    case "set-planets":
      return { ...store, planets: action.payload };
    case "set-people":
      return { ...store, people: action.payload };
    case "set-films":
      return { ...store, films: action.payload };
    case "set-vehicles":
      return { ...store, vehicles: action.payload };
    case "delete-favorites":
      return {...store, favorites: store.favorites.filter(item => item !== action.payload)};
    default:
      return store;
  }
}