import { Outlet } from "react-router"
import Navbar from "../Page/Navbar/Navbar"
import Footer from "../Page/Footer/Footer"

function Root() {
  return (
    <div>
        <Navbar></Navbar>
        <Outlet></Outlet>
        <Footer></Footer>
    </div>
  )
}

export default Root