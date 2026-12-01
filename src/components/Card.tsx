import type { ReactNode } from "react";

interface CardProps{
    title:string;
    children:ReactNode
}

function Card({title,children}:CardProps) {
    return (
        <div className="card p-5">
            <h2>{title}</h2>
            <div>
                {children}
            </div>
        </div>
    )
}

export default Card