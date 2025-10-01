import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import PostCard from "../components/PostCard";

export default function PostDetailPage() {
    const [post, setPost] = useState({});
    const params = useParams();


  console.log("Post ID:", params.id);

    useEffect(() => {
    async function getPost() {
      // UDSKIFT [dit-projekt-navn] med dit faktiske Firebase projekt navn!
      const url = `https://crud-fb-app-d4a87-default-rtdb.europe-west1.firebasedatabase.app/posts/${params.id}.json`;
      const response = await fetch(url);
      const postData = await response.json();

      console.log("Post data:", postData);

      // Tilføj ID til post objektet
      setPost({ id: params.id, ...postData });
    }
    getPost();
    }, [params.id]); // Re-fetch hvis ID ændres

  return (
    <section className="page" id="post-page">
    <div className="container">
      {post.id && <PostCard post={post} disableNavigation={true} />}
      {/* Action buttons kommer senere */}
    </div>
  </section>
  );
}