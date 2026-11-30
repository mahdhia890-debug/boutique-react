
import produits from '../data/produits.js';
import ProductCard from './ProductCard.jsx';
const ProductList = () => {
  return (
   <>
     {produits.map((p)=>(<ProductCard key={p.id} imgSrc={p.thumbnail} titre={p.title} prix={p.price}/>))}
   </>
  );
}

export default ProductList
