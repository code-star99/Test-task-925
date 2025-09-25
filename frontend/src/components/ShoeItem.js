import React from "react";

function ShoeItem({shoe, onDelete}) {
    const handleDelete = async() => {
        try {
            await fetch(`http://localhost:5000/shoes/${shoe.id}`, {method: 'DELETE'});
            onDelete(shoe.id);
        }catch(err){
            console.error('failed to delete shoe', err);
        }
    };

    return (
        <div style={{margin: '10px 0', padding: '10px', border: '1px solid #ccc'}}>
            <strong>{shoe.name}</strong> ({shoe.brand})
            <button 
                onClick={handleDelete}
                style={{marginLeft:'10px', padding: '3px 8px', cursor: 'pointer'}}
            >
                Delete
            </button>
        </div>
    );
}

export default ShoeItem;