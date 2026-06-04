import './index.css';
import { Routes, Route } from 'react-router-dom';
import Homepage from './Component/homepage';
import Product from './Component/product';
import { Navbar,Nav } from 'react-bootstrap';

function App() {
  return (
    <div>
     <Navbar className="bg-body-tertiary bg-dark justify-content-between" data-bs-theme="dark">
      <Navbar.Brand className="ml-30" href="#home">🍽️ Restoran</Navbar.Brand>
          <Nav className="mr-25">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/product">Menu</Nav.Link>
            <Nav.Link href="#link">Cart</Nav.Link>
          </Nav>
    </Navbar>
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="/product" element={<Product />} />
    </Routes>
    </div>
  );
}

export default App;