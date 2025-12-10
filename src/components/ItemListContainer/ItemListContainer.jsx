import { useState , useEffect } from "react"
import { ItemList } from "../ItemList/ItemList";
import api from "../../api/client";


export const ItemListContainer = () => {


    const [ products , setProducts ] = useState([])

   /*  useEffect(() => {
        fetch('/data/products.json')
        .then ((res) => {
            if (!res.ok) {
                throw new Error('error al cargar los productos');
            }
            return res.json();
        } ) 
        .then ((data) => {
            setProducts(data)
        })
        .catch ((error) => {
            console.error('Error fetching products:', error);
        });
        
        
    }, []) */
    useEffect(() => {
  const ctrl = new AbortController();
  api.get("/products", { signal: ctrl.signal })
    .then(res => setProducts(res))
    .catch(err => { if (err.name !== 'AbortError') console.error(err) });
  return () => ctrl.abort();
}, []);

return <section>
    <h1>Binevenid</h1>
    <ItemList list={products} />
</section>

}