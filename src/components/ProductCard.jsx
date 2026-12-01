
import {formatPrix} from '../utils/format.js';
 const ProductCard = ({imgSrc,titre,prix,badgePromo,badgeLimitedStock}) => {
  return (
    <div className="card">
    <div className='badges'>
      {badgePromo > 10 && <span className='badgePromo'>promo</span>}

      {badgeLimitedStock < 10 && <span className='badgeLimitedStock'>Stock limité</span>}
    </div>
    <img src={imgSrc ?? 'parfume.webp'} alt='product'/>
    <h3>{titre ?? 'parfume'}</h3>
    <p>{formatPrix(prix)}</p>
    <button>ajouter au panier</button>
      
    </div>
  )
}
export default ProductCard
