import React, { useEffect, useState } from 'react';
import { fetchToday, fetchGallery, fetchByDate } from './api';
import Dashboard from './components/Dashboard';
import DatePickerAPOD from './components/DatePickerAPOD';
import Gallery from './components/Gallery';


export default function App() {
  const [today, setToday] = useState(null);
  const [gallery, setGallery] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    (async () => {
      const t = await fetchToday();
      setToday(t);

      const g = await fetchGallery(12);
      setGallery(g);
    })();
  }, []);

  async function handlePick(date) {
    const res = await fetchByDate(date);
    setSelected(res);
  }

  return (
    <div className="app">
      <div className="topbar">🚀 NASA APOD Explorer</div>

      <div className="container">
        <div className="left">
          <Dashboard apod={selected || today} onOpen={setSelected} />
          <DatePickerAPOD onPick={handlePick} />
        </div>

        <div className="right">
          <Gallery items={gallery} onOpen={setSelected} />
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>✕</button>

            <h2>{selected.title}</h2>
            <small>{selected.date}</small>

            {selected.media_type === "image" ? (
              <img src={selected.hdurl || selected.url} alt={selected.title} />
            ) : (
              <iframe src={selected.url} width="100%" height="400" />
            )}

            <p className="explain">{selected.explanation}</p>
          </div>
        </div>
      )}
    </div>
  );
}