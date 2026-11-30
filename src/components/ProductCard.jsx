

const ProductCard = ({imgSrc,titre,prix}) => {
  return (
    <div className="card">
    <img src={imgSrc ?? 'parfume.webp'} alt='parfume'/>
    <h3>{titre ?? 'parfume'}</h3>
    <p>{prix ?? '150'}💲</p>
    <button>ajouter au panier</button>
      
    </div>
  )
}

export default ProductCard
