// import React from 'react';

// export default function Gallery({ items = [], onOpen }) {
//   return (
//     <div className="card">
//       <h3>Gallery</h3>
//       <div className="grid">
//         {items.map(it => (
//           <div key={it.date} className="thumb" onClick={()=> onOpen && onOpen(it)}>
//             {it.media_type === 'image' ? <img src={it.url} alt={it.title} /> : <div className="video">VIDEO</div>}
//             <small>{it.date}</small>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";

export default function Gallery({ items = [], onOpen }) {
  const [loaded, setLoaded] = useState({});

  const handleLoad = (key) => {
    setLoaded((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="card">
      <h3>Gallery</h3>

      <div className="grid">
        {items.map((it) => {
          const isLoaded = loaded[it.date];

          return (
            <div
              key={it.date}
              className="thumb"
              onClick={() => onOpen && onOpen(it)}
            >
              {!isLoaded && (
                <div className="skeleton">
                  <div className="shimmer"></div>
                </div>
              )}

              {it.media_type === "image" ? (
                <img
                  src={it.url}
                  alt={it.title}
                  loading="lazy"
                  style={{ display: isLoaded ? "block" : "none" }}
                  onLoad={() => handleLoad(it.date)}
                />
              ) : (
                <div className="video">VIDEO</div>
              )}

              <small>{it.date}</small>
            </div>
          );
        })}
      </div>
    </div>
  );
}
