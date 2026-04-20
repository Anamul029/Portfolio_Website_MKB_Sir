import { Outlet } from 'react-router-dom'
import NavBar from './NavBar/NavBar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'

const Layout = () => {
  return (
    <>
      <ScrollToTop />
      <div className='bg-[#000319] mx-auto'>
        <NavBar />
        <Outlet />
      </div>
      <Footer />
    </>
  )
}

export default Layout

