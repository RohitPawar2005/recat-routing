import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import Home from './Home'
import About from './About'


const Router = () => {
    return (
        <>
            <Routes>
                <Route path='/' element={<Layout />} />
                <Route index element={<Home />} />
                <Route path='About' element={<About />}>

                </Route>
            </Routes>
        </>
    )
}

export default Router
