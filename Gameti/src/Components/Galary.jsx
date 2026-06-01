// import axios from "axios";
// import { useState } from "react";
// function Galary() {
// const [query, setQuery] = useState("");
// const [images, setImages] = useState([]);
// const searchImages = async () => {
// const response = await axios.get("https://api.unsplash.com/search/photos", {
//       params: { query: query, per_page: 20 },
//       headers: { Authorization: `Client-ID ${import.meta.env.VITE_RAFAY}` },
//     });
//     setImages(response.data.results);
//   };
//   return (
//     <div className="container">
//       <h1>Image Search App </h1>
//       <div className="search-box">
//         <input
//           type="text"
//           placeholder="Search images..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//         />
//         <button onClick={searchImages}>Search</button>
//       </div>

//       <div className="image-grid">
//         {images.map((image) => (
//           <div className="card" key={image.id}>
//             <img src={image.urls.small} alt={image.alt_description} />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Galary;



// import axios from "axios";
// import { useState } from "react";

// function Galary() {
//   const [query, setQuery] = useState("");
//   const [images, setImages] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [searched, setSearched] = useState(false);

//   const searchImages = async () => {
//     if (!query.trim()) return;

//     setLoading(true);
//     setSearched(true);

//     try {
//       const response = await axios.get(
//         "https://api.unsplash.com/search/photos",
//         {
//           params: {
//             query: query,
//             per_page: 20,
//           },
//           headers: {
//             Authorization: `Client-ID ${import.meta.env.VITE_RAFAY}`,
//           },
//         }
//       );

//       setImages(response.data.results);
//     } catch (error) {
//       console.error("Error fetching images:", error);
//       setImages([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="container">
//       <h1>Image Search App</h1>

//       <div className="search-box">
//         <input
//           type="text"
//           placeholder="Search images..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && searchImages()}
//         />

//         <button onClick={searchImages}>Search</button>
//       </div>

//       {/* Loading State */}
//       {loading && <h2>⏳ Loading...</h2>}

//       {/* No Results Found */}
//       {!loading && searched && images.length === 0 && (
//         <h2>❌ No images found</h2>
//       )}

//       <div className="image-grid">
//         {images.map((image) => (
//           <div className="card" key={image.id}>
//             <img
//               src={image.urls.small}
//               alt={image.alt_description || "Image"}
//             />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Galary;


import axios from "axios";
import { useState } from "react";

function Galary() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [theme, setTheme] = useState("light");
  const [page, setPage] = useState(1);

  const searchImages = async (currentPage = page) => {
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const response = await axios.get(
        "https://api.unsplash.com/search/photos",
        {
          params: {
            query: query,
            per_page: 20,
            page: currentPage,
          },
          headers: {
            Authorization: `Client-ID ${import.meta.env.VITE_RAFAY}`,
          },
        }
      );

      setImages(response.data.results);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  const nextPage = () => {
    const newPage = page + 1;
    setPage(newPage);
    searchImages(newPage);
  };

  const prevPage = () => {
    if (page === 1) return;

    const newPage = page - 1;
    setPage(newPage);
    searchImages(newPage);
  };

  return (
    <div className={`container ${theme}`}>
      <div className="top-bar">
        <h1>Image Search App</h1>

        <button
          onClick={() =>
            setTheme(theme === "light" ? "dark" : "light")
          }
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀ Light Mode"}
        </button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search images..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) =>
            e.key === "Enter" && searchImages()
          }
        />

        <button onClick={() => searchImages()}>
          Search
        </button>
      </div>

      {/* Loading State */}
      {loading && <h2>⏳ Loading...</h2>}

      {/* No Results Found */}
      {!loading && searched && images.length === 0 && (
        <h2>❌ No images found</h2>
      )}

      <div className="image-grid">
        {images.map((image) => (
          <div className="card" key={image.id}>
            <img
              src={image.urls.small}
              alt={image.alt_description}
            />
          </div>
        ))}
      </div>

      {/* Pagination */}
      {images.length > 0 && (
        <div className="pagination">
          <button
            onClick={prevPage}
            disabled={page === 1}
          >
            Previous
          </button>

          <span> Page {page} </span>

          <button onClick={nextPage}>
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Galary;



