import { FaTimes } from "react-icons/fa"
import { navigations } from "../../data"
import Logo from "../Logo"
import { Link } from "react-scroll"
import "./Sidebar.css"

const Sidebar = ({openSidebar, onClose}) => {
  return (
    <>
    <div className={`sidebar ${openSidebar ? 'visible' : ''}`}>

    <div className="sidebar__wrapper">
<div className="flex__center top">
    <Logo />
    <button className="flex__center icon" onClick={onClose}>
        <FaTimes />
    </button>
</div>
<div className="middle navlinks"> {navigations.map((nav, index) => (
                <Link to={nav.to} onClick={onClose} activeClass="active" key={index} className='navitem' smooth={true} offset={-300}>
                    {nav.label}
                </Link>
            ))}
</div>
    </div>
    </div>
    </>
  )
}

export default Sidebar