import { createContext, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import Blogger from './Blogger';
import Counter from './Counter';
import Invento from './Invento';
import { ProductProvider } from './context/ProductContext.jsx';
import Meal from './Meal.jsx';
//import "bootstrap/dist/css/bootstrap.css";

//Steps to use React Context API
// Create the context: createContext()
export const AppNameContext = createContext();
// Create a provider: a provider is a super component and 
// it contains data | function that is to be accessed by 
// the children components as value prop
// Wrap a provider around the children that want to inherit the data
// Go inside children components that need the data and 
// consume the context: we use hook useContext(thecontexttouse)


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App />
    {/* <Counter /> */}
    {/* <Blogger /> */}
    {/* <ProductProvider>
      <AppNameContext.Provider    value={{appname:"Invento App", theme:"dark"}}>
        <Invento />
      </AppNameContext.Provider>
    </ProductProvider> */}
    <Meal />
  </StrictMode>,
)
