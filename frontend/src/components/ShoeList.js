import React from "react";
import ShoeItem from "./ShoeItem";

function ShoeList({shoes, onDelete}) {
    if (shoes.length === 0) return <p>No shoes avaialble!</p>

    return (
        <div>
            {shoes.map((shoe) => (
                <ShoeItem key={shoe.id} shoe={shoe} onDelete={onDelete}/>
            ))}
        </div>
    )
}

export default ShoeList;
