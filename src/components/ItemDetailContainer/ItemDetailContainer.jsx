import {ItemDetail} from "../ItemDetail/ItemDetail"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import api from "../../api/client"

export const ItemDetailContainer = () => {
    const [detail, setDetail] = useState({})
    const { id } = useParams()

    useEffect(() => {
        const ctrl = new AbortController();
        api.get(`/products/${id}`, { signal: ctrl.signal })
            .then(res => setDetail(res))
            .catch(err => { if (err.name !== 'AbortError') console.error(err) });
        return () => ctrl.abort();
    }, [id]);
    return <main>
        {Object.keys(detail).length ? (<ItemDetail detail={detail} />) : (<p>Cargando detalle...</p>)}
    </main>

}
