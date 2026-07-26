// Footer to consume what is inside AppNameContext: useContext()

import { useContext } from "react"
import { AppNameContext } from "../main"

const Footer = () => {

  const{appname, theme} = useContext(AppNameContext)    // to access what is inside AppNameContext
 
  return (
    <div className="row footer pt-5 pb-2">
      <div className="col text-center">
        <h5>{theme} Copyright &copy; {appname} 2025</h5>
      </div>
    </div>
  )
}

export default Footer