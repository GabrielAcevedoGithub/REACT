import { Item } from "../Item/Item"
import { Link } from "react-router-dom"

export const ItemList = ({ list }) => {
    return <div>
        {list.length ? list.map((prod) => <Link to={`/detail/${prod.id}`} key={prod.id} >
        
        <Item {...prod}/>

        </Link>) : <p> no hay productoss</p>}
            
    </div>
}







