import { useEffect, useState } from "react";

export default function UserAvatar({ uid }) {
  const [user, setUser] = useState({});
    useEffect(() => {
        async function getUser() {
            const url = `https://crud-fb-app-d4a87-default-rtdb.europe-west1.firebasedatabase.app/users/${uid}.json`;
            const response = await fetch(url);
            const data = await response.json();
          if (data) {
        setUser(data);
      }
    }
        getUser();
    },[uid])

  return (
  <div className="avatar">
    <img src={user?.image || "https://placehold.co/50x50.webp"} alt={user?.name || "User"} />
    <span>
      <h3>{user?.name || "Loading..."}</h3>
      <p>{user?.title || ""}</p>
    </span>
  </div>
);
}