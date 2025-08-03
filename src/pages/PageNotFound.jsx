import { Link } from "react-router-dom";
import img from "../assets/images/page-not-found.jpg";
import useTitle from "../hooks/useTitle";

export default function PageNotFound() {
    useTitle("PageNotFound");

    return (
        <div className="pageNotFound">
            <h1>404 / Page Not Found</h1>
            <img src={img} alt="" />
            <Link to="/" > <button> Back to HomePage </button> </Link>
        </div>
    )
}