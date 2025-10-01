import { useState, useEffect } from "react";
import PostCard from "../components/PostCard";


export default function HomePage() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        async function getPosts() {
            const url = "https://crud-fb-app-d4a87-default-rtdb.europe-west1.firebasedatabase.app/posts.json";
            const response = await fetch(url);
            const data = await response.json();

            const postsArray = Object.keys(data).map(key => ({
                id: key,
                ...data[key]
            }));
            setPosts(postsArray);
        }
        getPosts();
    }, [])

    return (
         <section className="page">
      <section className="grid">
        {posts.map(post => <PostCard post={post} key={post.id}/>)}
      </section>
    </section>
    );
}
