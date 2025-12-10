// c:\UNQ\REACT\pre\src\components\Admin\Admin.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext/useAuthContext";
import api from "../../api/client";

export const Admin = () => {
  const { logout } = useAuthContext();
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newProduct, setNewProduct] = useState({ title: "", price: "", description: "", imageUrl: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    api.get("/products", { signal: ctrl.signal })
      .then((res) => {
        // tu cliente devuelve el body directamente
        setProducts(res);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        console.error("Error fetching products:", err);
      })
      .finally(() => setLoading(false));

    return () => ctrl.abort();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleDelete = async (id) => {
    if (!confirm("¿Eliminar este producto?")) return;
    try {
      await api.del(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => String(p.id) !== String(id)));
    } catch (err) {
      console.error("Error eliminando:", err?.response || err);
      alert("Error eliminando producto");
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");
    // Validación mínima
    if (!newProduct.title || newProduct.title.trim() === "") {
      setError("El título es obligatorio");
      return;
    }
    const payload = {
      title: newProduct.title.trim(),
      price: Number(newProduct.price) || 0,
      description: newProduct.description || "",
      imageUrl: newProduct.imageUrl || ""
    };
    setSaving(true);
    try {
      const created = await api.post("/products", payload);
      // created es el body devuelto por la API
      setProducts((prev) => [created, ...prev]);
      setNewProduct({ title: "", price: "", description: "", imageUrl: "" });
    } catch (err) {
      console.error("Error agregando producto:", err?.response || err);
      setError("Error agregando producto");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <main style={{ padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <h1>Panel Admin - Gestión de Productos</h1>
        <button onClick={handleLogout} style={{ padding: "10px 20px", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
          Logout
        </button>
      </div>

      <form onSubmit={handleAdd} style={{ marginBottom: "20px", padding: "12px", border: "1px solid #ddd", borderRadius: "6px", maxWidth: "720px" }}>
        <h2 style={{ marginTop: 0 }}>Agregar Nuevo Producto</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 120px", gap: "8px", marginBottom: "8px" }}>
          <input
            type="text"
            placeholder="Título"
            value={newProduct.title}
            onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
            style={{ padding: "8px", boxSizing: "border-box" }}
            required
          />
          <input
            type="number"
            placeholder="Precio"
            value={newProduct.price}
            onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
            style={{ padding: "8px", boxSizing: "border-box" }}
            step="0.01"
            required
          />
          <input
            type="text"
            placeholder="URL de imagen"
            value={newProduct.imageUrl}
            onChange={(e) => setNewProduct({ ...newProduct, imageUrl: e.target.value })}
            style={{ padding: "8px", boxSizing: "border-box", gridColumn: "1 / -1" }}
          />
          <textarea
            placeholder="Descripción"
            value={newProduct.description}
            onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
            style={{ padding: "8px", boxSizing: "border-box", gridColumn: "1 / -1" }}
          />
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <div style={{ display: "flex", gap: "8px" }}>
          <button type="submit" disabled={saving} style={{ padding: "8px 12px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
            {saving ? "Guardando..." : "Agregar producto"}
          </button>
        </div>
      </form>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderBottom: "2px solid #333", backgroundColor: "#f5f5f5" }}>
            <th style={{ padding: "10px", textAlign: "left" }}>ID</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Título</th>
            <th style={{ padding: "10px", textAlign: "left" }}>Precio</th>
            <th style={{ padding: "10px", textAlign: "center" }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td style={{ padding: "10px" }}>{product.id}</td>
              <td style={{ padding: "10px" }}>{product.title ?? product.name}</td>
              <td style={{ padding: "10px" }}>${product.price}</td>
              <td style={{ padding: "10px", textAlign: "center" }}>
                <button style={{ marginRight: "10px", padding: "5px 10px", backgroundColor: "#007bff", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                  Editar
                </button>
                <button onClick={() => handleDelete(product.id)} style={{ padding: "5px 10px", backgroundColor: "#dc3545", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
};