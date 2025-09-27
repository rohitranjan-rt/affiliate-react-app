import React from "react";
import '../styles/AffiliateLinksList.css';

function AffiliateLinkCard({ link }) {
  return (
    <div className="affiliate-card">
      <a href={link.url} target="_blank" rel="noopener noreferrer">
        <img src={link.image} alt={link.title} className="affiliate-image" />
        <h3 className="affiliate-title">{link.title}</h3>
      </a>
    </div>
  );
}

export default AffiliateLinkCard;
