
import {formatPrix} from '../utils/format.js';
 const ProductCard = ({imgSrc,titre,prix}) => {
  return (
    <div className="card">
    <img src={imgSrc ?? 'parfume.webp'} alt='product'/>
    <h3>{titre ?? 'parfume'}</h3>
    <p>{formatPrix(prix)}</p>
    <button>ajouter au panier</button>
      
    </div>
  )
}
export default ProductCard
