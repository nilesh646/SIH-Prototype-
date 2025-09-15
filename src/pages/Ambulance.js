import React from "react";

export default function Ambulance() {
  return (
    <div className="page simple">
      <div className="container">
        <h2>Call Ambulance</h2>
        <p>Emergency numbers vary by region. Example: 102 / 108.</p>
        <a className="btn danger" href="tel:102">Call 102</a>
      </div>
    </div>
  );
}
