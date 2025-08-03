import { useEffect, useState } from "react";
import { getDocs, collection } from "firebase/firestore";
import { db } from "../firebase/config";
import PostCard from "../components/PostCard";
import useTitle from "../hooks/useTitle";
import SkeletonCard from "../components/SkeletonCard";

export default function HomePage() {
    useTitle("Home");
    const [posts, setPosts] = useState(new Array(2).fill(false) ); // creating an array with two elements both filled with false.
    const [toggle, setToggle] = useState(false);
    const postsRef = collection(db, "posts");

    useEffect(() => {
        async function getPosts() {
            const data = await getDocs(postsRef);
            setPosts(data.docs.map((document) => (
                { ...document.data(), id: document.id }
            )));
        }
        getPosts();
    }, [toggle])

    return (
        <section>
            {posts.map((post, index) => {
                return post ? (<PostCard
                    key={post.id}
                    post={post}
                    toggle={toggle}
                    setToggle={setToggle}
                />) : (<SkeletonCard key={index}/>)
            })}
        </section>
    )
}