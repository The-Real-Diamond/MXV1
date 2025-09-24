import React from "react";
import Hotspot from "./Hotspot";

const hotspots = [
  {
    id: 1,
    position: "hotspot-top-left",
    imageSrc: "assets/img/map/map-over-img.png",
    altText: "PromoSigns",
    address: "7 شارع عبد الله علي متفرع من شارع نوال - الدقي",
  },
  {
    id: 2,
    position: "hotspot-top-right",
    imageSrc: "assets/img/map/map-over-img.png",
    altText: "PromoSigns",
    address: "Giza, Egypt",
  },
  {
    id: 3,
    position: "hotspot-bottom-left",
    imageSrc: "assets/img/map/map-over-img.png",
    altText: "PromoSigns",
    address: "Phone: 0237606081",
  },
  {
    id: 4,
    position: "hotspot-bottom-right",
    imageSrc: "assets/img/map/map-over-img.png",
    altText: "PromoSigns",
    address: "Mobile: 01149400042 / 01279796719",
  },
];

const MapHotspot = () => {
  return (
    <div className="cs-map-hotspot-wrap">
      <div className="hotspot-image-container">
        <div className="cs-hotspot-map-img">
          <img src="assets/img/map/map-htspot-img.png" alt="PromoSigns" />
        </div>

        {hotspots.map((hotspot) => (
          <Hotspot
            key={hotspot.id}
            position={hotspot.position}
            imageSrc={hotspot.imageSrc}
            altText={hotspot.altText}
            address={hotspot.address}
          />
        ))}
      </div>
    </div>
  );
};

export default MapHotspot;
