import './App.css';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Section from './components/Section.jsx';

const App = () => {
  return (
    <div className='parent'>
     <Header/>
     <main>
       <Section/>
     </main>
     <Footer/>
    </div>
  )
}

export default App

