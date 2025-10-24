
import './App.css';
// import Counter from './components/Counter';
// import Color from './components/Color';
import Hello from './components/Hello';
import UserInfo from './components/UserInfo';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import Footer from './components/Footer';

function App(props) {
  return (
    <div className="App">
    {<Hello/>}
     <UserInfo/>
    <Header/>
 <ProductCard/>
 <Footer/>

    </div>
  );
}

export default App;
