import React, {useState} from "react";

function AppShoeForm({onAdd}) {
    const [name, setName] = useState('');
    const [brand, setBrand] = useState('');

    const handleSubmit = async(e) => {
        e.preventDefault();
        if(!name || !brand) return alert('Name and brand required.');

        try{
            const res = await fetch('http://localhost:5000/shoes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json'},
                body: JSON.stringify({name, brand})
            });
            const data = await res.json();
            onAdd(data);
            setName('');
            setBrand('');
        }catch(err){
            console.error('Failed to add shoe', err)
        }
    };

    return (
        <form onSubmit={handleSubmit} style={{marginBottom: '20px'}}>
            <input
             type="text"
             placeholder="Shoe Name"
             value={name}
             onChange={(e) => setName(e.target.value)}
             style={{marginRight: '10px', padding: '5px'}}
             />
             <input
             type="text"
             placeholder="Brand"
             value={brand}
             onChange={(e) => setBrand(e.target.value)}
             style={{marginRight: '10px', padding: '5px'}}
             />
             <button type="submit" style={{padding: '5px 10px'}}>Add shoe</button>
        </form>
    )
}

export default AppShoeForm;