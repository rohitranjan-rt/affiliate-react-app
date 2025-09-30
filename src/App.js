import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AffiliateLinksList from "./components/AffiliateLinksList";
import AddAffiliateLink from "./components/AddAffiliateLink";
import AffiliateHeader from './components/AffiliateHeader';
import './styles/AffiliateLinksList.css';
import axios from 'axios';




export default function App() {
//  const [affiliateLinks, setAffiliateLinks] = useState([
//    {
//      title: "Amazon Echo Dot",
//      url: "https://www.amazon.com/dp/B07FZ8S74R?tag=your-affiliate-id",
//      image: "https://images-na.ssl-images-amazon.com/images/I/61IxWv3ecpL._AC_SL1000_.jpg"
//    },
//    {
//      title: "Fire TV Stick",
//      url: "https://www.amazon.com/dp/B0791TX5P5?tag=your-affiliate-id",
//      image: "https://images-na.ssl-images-amazon.com/images/I/51CgKGfMelL._AC_SL1000_.jpg"
//    }
//  ]);


  const [affiliateLinks, setAffiliateLinks] = useState();

    useEffect(() => {
        axios.get('http://localhost:8080/api/getItems').then(
            response => {
            console.log(response);
                setAffiliateLinks(response);
            }
        ).catch(error => {
        console.log(error);
            console.error(error);
        })
    }, [])
  const addLink = (link) => {
    setAffiliateLinks([...affiliateLinks, link]);
  };

console.log('affiliateLinks ---> ', affiliateLinks);
  return (
    <>
    <AffiliateHeader />

      <Router>
        <Routes>
          <Route path="/" element={<AffiliateLinksList affiliateLinks={affiliateLinks} />} />
          <Route path="/add" element={<AddAffiliateLink addLink={addLink} />} />
        </Routes>
      </Router>

      <footer className="affiliate-footer">
        <span className="affiliate-footer-text">© {new Date().getFullYear()} Amazon Affiliate Links. All rights reserved.</span>
      </footer>
    </>
  );
}
