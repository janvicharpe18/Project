import React from "react";
import "./Gallery.css";

export default function Gallery() {
  return (
    <section className="gallery">
      <h2>
        Share your setup with <br />
        <span>#FuniroFurniture</span>
      </h2>

      <div className="gallery-grid">
        <img src="https://i.pinimg.com/originals/26/26/9c/26269cba39538183f66752dbc4b5fd55.png" alt="Setup 1" />
        <img src="https://i5.walmartimages.com/asr/1c8c407e-ce73-47b1-a9e9-e89b0a427eab_1.bc9cb7bca82b4ce9124336be4a83b174.jpeg?odnWidth=1000&odnHeight=1000&odnBg=ffffff" alt="Setup 2" />
        <img src="https://m.media-amazon.com/images/I/711DxvZTb7L._SL1500_.jpg" alt="Setup 3" />
        <img src="https://ii1.pepperfry.com/media/catalog/product/s/e/494x544/segur-sheesham-wood-queen-size-bed-in-provincial-teak-finish-with-hydraulic-storage-segur-sheesham-w-ptnso8.jpg" alt="Setup 4" />
        <img src="https://i.pinimg.com/originals/1d/b4/64/1db46466b2abddcb13b86936b0eed2fe.jpg" alt="Setup 5" />
        <img src="http://c.shld.net/rpx/i/s/i/spin/10138141/prod_1570168712" />
        <img src="https://m.media-amazon.com/images/I/71T62KDxqXL._AC_SL1500_.jpg" alt="Setup 7" />
        <img src="https://i5.walmartimages.com/seo/ADDHAT-Table-Top-Planter-Flower-Pots-Indoor-Succulent-Pot-Black-1Pack_08d7c160-fa76-46e8-86cb-392100ecb4be.4fd460f7910c549f9fbc285870a51501.jpeg" alt="Setup 8" />
        <img src="https://i.pinimg.com/originals/bb/e1/ee/bbe1ee5711f1eb3f323a14f5b7865af9.jpg" alt="Setup 9" />
      </div>
    </section>
  );
}