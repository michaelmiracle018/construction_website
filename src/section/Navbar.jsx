import "./Navbar.css"
import Logo from '../components/Logo'
import { navigations } from '../data'
import { Link } from 'react-scroll'
import SocialHandles from "../components/SocialHandles"
import {FaArrowTurnDown} from "react-icons/fa6"
import { FiMenu } from "react-icons/fi"
import { useState } from "react"
import Sidebar from '../components/Sidebar'
import useNavbar from "../hooks/useNavbar"


const Navbar = () => {
    const [openSidebar, setOpenSidebar] = useState(false);
    const {showNavbar} = useNavbar() 

  return (
    <>
    <Sidebar openSidebar={openSidebar} onClose={() => setOpenSidebar(false)} />

    <nav className={`navbar  flex__center ${showNavbar ? "drop" : ""}`}>
        <Logo />
        <div className='navbar__links'>
            {navigations.map((nav, index) => (
                <Link to={nav.to}  activeClass="active" key={index} className='nav__item' smooth={true} offset={-300}>
                    {nav.label}
                </Link>
            ))}
        </div>
        <SocialHandles />
        <div className="flex__center ">
            <Link to="contact" smooth={true} className="flex__center btn primary">Get a quote
            <FaArrowTurnDown />
            </Link>
            <button onClick={() => setOpenSidebar(!openSidebar)} className="flex__center icon menu__btn">
                <FiMenu />
            </button>
        </div>
    </nav>
    </>
  )
}

export default Navbar