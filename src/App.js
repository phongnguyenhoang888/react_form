import logo from './logo.svg';
import './App.css';
import Header from './Fe/header';
import Footer from './Fe/footer';
import Home from './Fe/home';

function App(props) {
  return (
  <>
    <Header/>
     {props.children}
    <Footer/>
  </>
  );
}

export default App;
