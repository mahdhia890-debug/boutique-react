

import ProductCard from './ProductCard.jsx';
const ProductList = ({produits}) => {
  return (
   <div>
     {produits.map((p)=>(<ProductCard key={p.id} imgSrc={p.thumbnail} titre={p.title} prix={p.price}/>))}
   </div>
  );
}

export default ProductList
