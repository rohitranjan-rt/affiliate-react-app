import React from "react";
import { Link } from "react-router-dom";
import '../styles/AffiliateLinksList.css';
import AffiliateHeader from './AffiliateHeader';
import AffiliateLinkCard from './AffiliateLinkCard';

function AffiliateLinksList({ affiliateLinks }) {
  return (
  console.log(affiliateLinks),
    <div>
     <Link to="/add">Add Affiliate Link</Link>
      <div className="affiliate-flex">
        {affiliateLinks.length === 0 ? (
          <p>No affiliate links yet.</p>
        ) : (
          affiliateLinks.map((link, idx) => (
            <AffiliateLinkCard key={idx} link={link} />
          ))
        )}
      </div>
    </div>
  );
}

export default AffiliateLinksList;
