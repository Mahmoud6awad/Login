import React from 'react'

import Navber from '../componants/Navbar.jsx'
import Header from '../componants/Header.jsx'

const Home = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-[url("/bgimg.png)] bg-cover bg-center'>
      <Navber/>
      <Header/>
      
    </div>
  )
}

export default Home
