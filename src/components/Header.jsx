import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { signInWithPopup, signOut } from "firebase/auth";
import { auth, provider } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Header() {
    const [isAuth, setIsAuth] = useState(JSON.parse(localStorage.getItem("isAuth")) || false);

    const navigate = useNavigate();

    function handleLogin() {
        signInWithPopup(auth, provider).then((result) => {
            setIsAuth(true);
            localStorage.setItem("isAuth", true);
        })
    }

    function handleLogout() {
        signOut(auth);
        setIsAuth(false);
         localStorage.setItem("isAuth", false);
         navigate("/");
    }

    return (
        <header>
            <Link to="/" className="logo">
                <img src={logo} alt="WriteNode's Logo" />
                <span>WriteNode</span>
            </Link>
            <nav className="nav">
                <NavLink to="/" className="link" end>Home</NavLink>

                {isAuth ? (
                    <>
                        <NavLink to="/create" className="link">Create</NavLink>
                        <button onClick={ handleLogout } className="auth"><i className="bi bi-box-arrow-right"></i>Logout</button>
                    </>
                ) : (
                    <button onClick={ handleLogin } className="auth"><i className="bi bi-google"></i> Login</button>
                )}
            </nav>
        </header>
    )
}