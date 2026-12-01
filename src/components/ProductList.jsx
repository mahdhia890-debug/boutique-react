

import ProductCard from './ProductCard.jsx';
const ProductList = ({produits}) => {
//  if(produits.length===0){
//   return <p className='vide'>Aucun produit</p>;

//  }
//  else {
//   return produits.map((p)=>(<ProductCard key={p.id} imgSrc={p.thumbnail} titre={p.title} prix={p.price} badgePromo={p.discountPercentage} badgeLimitedStock={p.stock}/>));

//  }
return(
           <div>
{produits.length!==0 ? produits.map((p)=>(<ProductCard key={p.id} imgSrc={p.thumbnail} titre={p.title} prix={p.price} badgePromo={p.discountPercentage} badgeLimitedStock={p.stock}/>)) : <p className='vide'>Aucun produit</p>}
           </div>
);
}

export default ProductList
//{produits.length!==0 ? produits.map((p)=>(<ProductCard key={p.id} imgSrc={p.thumbnail} titre={p.title} prix={p.price} badgePromo={p.discountPercentage} badgeLimitedStock={p.stock}/>)) : <p className='vide'>Aucun produit</p>}