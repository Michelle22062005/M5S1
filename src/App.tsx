import React from 'react';
import logo from './logo.svg';
import './App.css';
import ProductList from './components/ProductList';
import UserList from './components/UserList';

function App() {
  return (
    <div className="App">
      <h1 style={{ marginBottom: "30px"}}>E-commerce Lite</h1>
      <section style={{ marginBottom:"50px"}}>
        <ProductList />
      </section>

      <section>

        <UserList />
      </section>
    </div>
  );
}

export default App;


