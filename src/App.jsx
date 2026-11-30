import './App.css';
import Header from './components/Header.jsx';
import ProductCard from './components/ProductCard.jsx';
import Footer from './components/Footer.jsx';

const App = () => {
  return (
    <div className='parent'>
     <Header/>
     <main>
       <ProductCard/>
       <ProductCard/>
       <ProductCard/>
     
   
     </main>
     <Footer/>
    </div>
  )
}

export default App

