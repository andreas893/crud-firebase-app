import UserAvatar from "./UserAvatar";
import { useNavigate } from "react-router";

export default function PostCard({ post, disableNavigation = false }) {
    const navigate = useNavigate();

    function handleClick() {
    if (!disableNavigation) {
      navigate(`/posts/${post.id}`);
    }
  }

  return (
    <article className="post-card" onClick={handleClick} style={{ cursor: disableNavigation ? "default" : "pointer" }}>
        < UserAvatar uid={post.uid} />
      <img src={post.image} alt={post.caption} />
      <h2>{post.caption}</h2>
    </article>
  );
}