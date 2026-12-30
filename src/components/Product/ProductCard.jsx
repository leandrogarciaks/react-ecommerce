import { ProductDetail } from "./ProductDetail";

const productData = [
  {
    id: 1,
    image:
      "https://www.maximus.com.ar/Temp/App_WebSite/App_PictureFiles/Items/miglo-21QK0014AR_600.jpg",
    stock: 100,
    reviews: [],
    title:
      'Lenovo Thinkpad T14 Gen 6 14" Wuxga Amd Ryzen Ai 7 Pro 350 16gb Ram 512gb Ssd W11 Pro',
    price: 499,
  },
  {
    id: 2,
    image:
      "https://www.maximus.com.ar/Temp/App_WebSite/App_PictureFiles/Items/30-CX45015_600.jpg",
    stock: 0,
    reviews: [],
    title: 'Cx 15.6" Fhd Intel Core Ultra 5 115u 16gb Ram 512gb Ssd',
    price: 499,
  },
  {
    id: 3,
    image:
      "https://www.maximus.com.ar/Temp/App_WebSite/App_PictureFiles/Items/miglo-NX.BMLAL.002_600.jpg",
    stock: 25,
    reviews: [],
    title:
      'Acer Travelmate P2 Tmp215-55-G2 15.6" Fhd Intel Core Ultra 7 255u 16gb Ram 512gb Ssd W11 Pro',
    price: 699,
  },
  {
    id: 4,
    image:
      "https://www.maximus.com.ar/Temp/App_WebSite/App_PictureFiles/Items/ARK25210FI8_600.jpg",
    stock: 15,
    reviews: [],
    title: "Monitor Samsung 24 pulgadas Full HD IPS 75Hz",
    price: 199,
  },
  {
    id: 5,
    image:
      "https://www.maximus.com.ar/Temp/App_WebSite/App_PictureFiles/Items/6950376704962_600.jpg",
    stock: 0,
    reviews: [],
    title: "Teclado Mecánico Logitech G Pro RGB",
    price: 129,
  },
  {
    id: 6,
    image:
      "https://www.maximus.com.ar/Temp/App_WebSite/App_PictureFiles/Items/910-005793_600.jpg",
    stock: 40,
    reviews: [],
    title: "Mouse Logitech G502 Hero Gaming 25600 DPI",
    price: 89,
  },
];

export const ProductCard = () => {
  const handlePurchase = (id) => {
    console.log(`handlePurchase ${id}`);
  };

  return (
    <>
      <div className="product-content flex">
        {productData.map((product) => (
          <ProductDetail
            key={product.id}
            data={product}
            purchase={() => handlePurchase(product.id)}
          />
        ))}
      </div>
    </>
  );
};
