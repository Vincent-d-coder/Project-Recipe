import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Footer from './Footer';

function Layout() {
  return (
    <>
      <Navbar />
      <div style={{ display: "flex" }}>
        <Sidebar />
        <main className="container">
          <Outlet />
        </main>
      </div>
      <Footer />
    </>
  );
}

export default Layout;
//“I imported Outlet from react-router-dom because my app uses nested routes.
//Layout is the wrapper that includes Navbar, Sidebar, and Footer.
//<Outlet /> is the place inside Layout where each page—like Dashboard or RecipeDetails—is rendered depending on the route.
//It’s basically a placeholder for the current page.”