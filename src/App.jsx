import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [tytul, setTytul] = useState('');
  const [rodzaj, setRodzaj] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(`tytul: ${tytul}; rodzaj: ${rodzaj}`);
  };

  return (
    <div className="container mt-3" style={{ padding: '20px' }}>
      <form onSubmit={handleSubmit} className="mt-3">

        <div className="mb-3">
          <label htmlFor="tytulFilmu" className="form-label">Tytuł filmu</label>
          <input
            type="text"
            id="tytulFilmu"
            className="form-control"
            value={tytul}
            onChange={(e) => setTytul(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="rodzajFilmu" className="form-label">Rodzaj</label>
          <select
            id="rodzajFilmu"
            className="form-select"
            value={rodzaj}
            onChange={(e) => setRodzaj(e.target.value)}
          >
            <option value="">-- wybierz rodzaj --</option>
            <option value="1">Komedia</option>
            <option value="2">Obyczajowy</option>
            <option value="3">Sensacyjny</option>
            <option value="4">Horror</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">Dodaj</button>
      </form>
    </div>
  );
}

export default App;
