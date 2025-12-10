import { Item } from "../Item/Item"

export const ItemDetail = ({ detail }) => {
    return (<Item {...detail}>
        <button> agreger al carrito </button>
    </Item>)

}