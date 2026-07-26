import "./css/index.css"

import Header from "./components/Header"
import Hero from "./components/Hero"
import Main from "./components/Main"
import Footer from "./components/Footer"


function App(){

  const pageVisit = 20;

  const categories = ["Soup", "Stew", "Snacks", "Swallow"]

  // Assume we sent a request to a backend aoi and what came
  // back is an array of objects like below
  const products = [
    {
      id: 1,
      name: "Tomato ketchup",
      price: 4000,
      image: "hero.png"
    },
    {
      id: 2,
      name: "Apple ketchup",
      price: 10000,
      image: "hero.png"
    },
    {
      id: 3,
      name: "Lemon ketchup",
      price: 2000,
      image: "hero.png"
    }
  ] 

  return(
    <div className="container">
      <Header xyz = { pageVisit } />
      <Hero cats = { categories } />
      <Main xyz = { pageVisit } products={products} />
      <Footer />
    </div>
  )
}

export default App