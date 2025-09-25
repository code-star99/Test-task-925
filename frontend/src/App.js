import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';
import AppShoeForm from './components/AddShoeForm';
import ShoeList from './components/ShoeList';

function App() {
  const [shoes, setShoes] = useState([]);

  const fetchShoes = async () => {

    try{
      const res = await fetch('http://localhost:5000/shoes');
      const data = await res.json();
      setShoes(data);
    }catch (err){
      console.error('Failed to fetch shoes', err)
    }
  }
  useEffect(()=>{
    fetchShoes();
  }, []);

  const handleAddShoe = (shoe) => setShoes([...shoes, shoe]);
  const handleDeleteShoe = (id) => setShoes(shoes.filter((s) => s.id !== id));

  return (
    <div style={{padding: '20px', maxWidth: '600px', margin: '0 auto'}}>
      <h1>
        Shoes Inventory
      </h1>
      <AppShoeForm onAdd={handleAddShoe} />
      <ShoeList shoes = {shoes} onDelete={handleDeleteShoe} />
    </div>
  );
}

export default App;
