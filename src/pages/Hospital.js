import React from "react";

export default function Hospital() {
  return (
    <div className="page simple">
      <div className="container">
        <h2>Nearest Hospitals</h2>
        <p>Click the button to open Google Maps with nearby hospitals.</p>
        <a className="btn" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/hospital+near+me">Open Maps</a>
      </div>
    </div>
  );
}
