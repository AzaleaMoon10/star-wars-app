import { Link } from "react-router-dom";
import starwarslogo from "../../styles/assets/star_wars_logo_PNG18-851530160.png"

export const Navbar = () => {
	return (
		<nav className="navbar navbar-dark mb-3">
			<div className="">
				<Link to="/" className=" btn"><img className="logo" src={starwarslogo} alt="" /></Link>
			</div>
		</nav>
	);
};