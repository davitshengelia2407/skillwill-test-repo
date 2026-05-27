
import Product from "../components/Products/Product";

import pizza1 from './../assets/Product-images/pizza1.png';
import pizza2 from './../assets/Product-images/pizza2.png';
import burger1 from './../assets/Product-images/burger1.png';

import cola from './../assets/filter-icons/cola.png';
import combo from './../assets/filter-icons/combo.png';
import fries from './../assets/filter-icons/fries.png';
import { useParams } from "react-router-dom";
import Themes from "../components/Themes/Themes";

const products = [
  {
    image: pizza1,
    title: "Terminal Pizza",
    rating: 4.9,
    stock: 200,
    price: 60,
    id: 'pizza'
  },

  {
    image: pizza2,
    title: "Margarita Pizza",
    rating: 4.9,
    stock: 200,
    price: 60,
    id: 'pizza'
  },

  {
    image: burger1,
    title: "King Burger",
    rating: 4.9,
    stock: 200,
    price: 60,
    id: 'burger'
  },

  {
    image: fries,
    title: "Fries",
    rating: 4.9,
    stock: 200,
    price: 60,
    id: "fries"
  },

  {
    image: combo,
    title: "Combo",
    rating: 4.9,
    stock: 200,
    price: 60,
    id: "combo"
  },

  {
    image: cola,
    title: "Cola",
    rating: 4.9,
    stock: 200,
    price: 60,
    id: "cola"
  }
];

function ProductsPage() {

  const { category } = useParams();

  const filteredProducts =
    category
      ? products.filter(item => item.id === category)
      : products;

  return (



    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '20px'
      }}
    >
      <Themes></Themes>

      {filteredProducts.length > 0 ? (

        filteredProducts.map((item, index) => (

          <Product
            key={index}
            image={item.image}
            title={item.title}
            rating={item.rating}
            stock={item.stock}
            price={item.price}
          />

        ))

      ) : (

        <p>No products found.</p>

      )}

    </div>

  );
}

export default ProductsPage;