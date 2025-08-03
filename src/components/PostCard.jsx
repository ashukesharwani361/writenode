import { doc, deleteDoc } from "firebase/firestore";
import { auth, db } from "../firebase/config";

export default function PostCard({ post, toggle, setToggle }) {
    const isAuth = JSON.parse(localStorage.getItem("isAuth"));

    async function handleDelete() {
        const document = doc(db, "posts", post.id);
        await deleteDoc(document);
        setToggle(!toggle);
    }

    return (
        <div className="card">
            <p className="title">{ post.title }</p>
            <p className="description">{ post.description }</p>
            <p className="control">
                <span className="author">{ post.auth.name }</span>
                { isAuth && (post.auth.id === auth.currentUser.uid) && <span onClick={handleDelete} className="delete"><i className="bi bi-trash3"></i></span> }                
            </p>
        </div>
    )
}