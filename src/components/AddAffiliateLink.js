import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../styles/AffiliateLinksList.css';
import AffiliateHeader from './AffiliateHeader';

function AddAffiliateLink({ addLink }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [image, setImage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !url || !image) return;
    addLink({ title, url, image });
    navigate("/");
  };

  return (
    <div>
      <h2>Add Affiliate Link</h2>
      <form onSubmit={handleSubmit} className="affiliate-form">
        <div>
          <label>Title:</label>
          <input value={title} onChange={e => setTitle(e.target.value)} required className="affiliate-input" />
        </div>
        <div>
          <label>Affiliate URL:</label>
          <input value={url} onChange={e => setUrl(e.target.value)} required className="affiliate-input" />
        </div>
        <div>
          <label>Image URL:</label>
          <input value={image} onChange={e => setImage(e.target.value)} required className="affiliate-input" />
        </div>
        <button type="submit" className="affiliate-btn">Add Link</button>
      </form>
    </div>
  );
}

export default AddAffiliateLink;
