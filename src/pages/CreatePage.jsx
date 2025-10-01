// 📁 pages/CreatePage.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreatePage() {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState("");
  const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();

         if (!caption.trim()) {
            console.error("Caption er påkrævet");
            return;
        }

        if (!image.trim()) {
            console.error("Billede URL er påkrævet");
            return;
        }
        console.log("Form submitted:", { caption, image });
        
        const newPost = {
            caption: caption,
            image: image,
            uid: "fTs84KRoYw5pRZEWCq2Z",
            createdAt: Date.now()
        };
         console.log("New post:", newPost);

        const url = "https://crud-fb-app-d4a87-default-rtdb.europe-west1.firebasedatabase.app/posts.json";
        const response = await fetch(url, {
        method: "POST",
        body: JSON.stringify(newPost)
        });

        console.log("Response:", response.ok);

        if (response.ok) {
        console.log("Post oprettet succesfuldt!");
        navigate("/"); // Gå tilbage til forsiden
        } else {
        console.error("Fejl ved oprettelse af post");
        }
                
    }


  return (
    <section className="page">
      <div className="container">
        <h1>Opret nyt post</h1>
       <form className="form-grid" onSubmit={handleSubmit}>
            <label htmlFor="caption">Caption</label>
            <input
                id="caption"
                type="text"
                value={caption}
                placeholder="Skriv en caption..."
                onChange={e => setCaption(e.target.value)}
            />

            <label htmlFor="image-url">Image URL</label>
            <input
                id="image-url"
                type="url"
                value={image}
                placeholder="Indsæt billede URL..."
                onChange={e => setImage(e.target.value)}
            />

            <label htmlFor="image-preview">Preview</label>
            <img
            id="image-preview"
            className="image-preview"
            src={image || "https://placehold.co/600x400?text=Indsæt+billede+URL"}
            alt="Preview"
            onError={e => {
                e.target.src = "https://placehold.co/600x400?text=Ugyldigt+billede";
            }}
            />

            <div className="btns">
                <button type="submit">Gem</button>
            </div>
        </form>
      </div>
    </section>
  );
}