

// import React from "react";

// export default function Dashboard({ apod, onOpen }) {
//   if (!apod) return <div className="card">Loading...</div>;

//   return (
//     <div className="card dash">
//       <h2>{apod.title}</h2>

//       <div onClick={() => onOpen(apod)}>
//         {apod.media_type === "image" ? (
//           <img src={apod.url} alt={apod.title} />
//         ) : (
//           <iframe src={apod.url} title="video" width="100%" height="300" />
//         )}
//       </div>

//       <p className="explain">
//         {apod.explanation.slice(0, 200)}...
//       </p>

//       <small>{apod.date}</small>
//     </div>
//   );
// }

import React, { useState } from "react";

export default function Dashboard({ apod, onOpen }) {
  const [loaded, setLoaded] = useState(false);

  if (!apod) return <div className="card">Loading...</div>;

  return (
    <div className="card dash">
      <h2>{apod.title}</h2>

      <div onClick={() => onOpen(apod)}>
        {!loaded && (
          <div className="skeleton-dash">
            <div className="shimmer"></div>
          </div>
        )}

        {apod.media_type === "image" ? (
          <img
            src={apod.url}
            alt={apod.title}
            style={{ display: loaded ? "block" : "none" }}
            onLoad={() => setLoaded(true)}
          />
        ) : (
          <iframe src={apod.url} width="100%" height="300" title="video" />
        )}
      </div>

      <p className="explain">{apod.explanation.slice(0, 200)}...</p>

      <small>{apod.date}</small>
    </div>
  );
}
