import React from 'react'
import { Outlet, Link } from 'react-router-dom'



const Layout = () => {
    return (
        <>
            <ul>
                <li>
                    <Link to="/Home" className='bg-amber-600' > Home </Link>

                </li>
                <li><Link to="/About"> About</Link></li>
            </ul>
            <Outlet />
        </>

    )
}

export default Layout