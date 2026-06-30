import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Home } from "./Pages/Home/Home";
import { Navbar } from "./components/layouts/Navbar";
import Footer from "./components/layouts/Footer";
import ProductDetails from "./Pages/Shop/ProductDetails";

function AppContent(){
  return(
    <div>
      <Navbar />
      <main className="pt-14 md:pt-20">
        <Routes>
          <Route path="/" element={ <Home />} />
          <Route path="/product/:id" element={ <ProductDetails />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App;