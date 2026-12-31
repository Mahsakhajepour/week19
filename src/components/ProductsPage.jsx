import { useState, useEffect } from "react";
import styles from "./ProductsPage.module.css";
import editIcon from "../assets/edit.svg";
import deleteIcon from "../assets/trash.svg";
import deleteImage from "../assets/Close.svg";
import AddProductModal from "./AddProductModal";
import EditProductModal from "./EditProductModal";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [reload, setReload] = useState(0);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((data) => setProducts(data.data))
      .catch((error) => {
        setProducts([]);
        console.log(error);
      });
  }, [reload]);

  const filteredProducts = products.filter((product) =>
    product.name.includes(search),
  );

  const handleDelete = async () => {
    try {
      const res = await fetch(
        `http://localhost:3000/products/${productToDelete.id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      if (!res.ok) return alert("حذف نشد، دوباره وارد حساب شوید");

      setReload(reload + 1);
      setProductToDelete(null);
    } catch {
      alert("ارتباط با سرور برقرار نشد");
    }
  };

  return (
    <div className={styles.container} dir="rtl">
      <header className={styles.header}>
        <input
          className={styles.search}
          type="search"
          placeholder="جستجو کالا"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className={styles.user}>
          <span className={styles.avatar}></span>
          <div>
            <h1>میلاد عظمی</h1>
            <h2>مدیر</h2>
          </div>
        </div>
      </header>

      <div className={styles.title}>
        <h1>مدیریت کالا</h1>
        <button className={styles.addButton} onClick={() => setIsAddOpen(true)}>
          افزودن محصول
        </button>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>نام کالا</th>
            <th>موجودی</th>
            <th>قیمت</th>
            <th>شناسه کالا</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.quantity}</td>
              <td>{product.price}</td>
              <td>{product.id}</td>
              <td className={styles.actions}>
                <button
                  aria-label="ویرایش"
                  onClick={() => setProductToEdit(product)}
                >
                  <img src={editIcon} alt="" width={16} />
                </button>
                <button
                  aria-label="حذف"
                  onClick={() => setProductToDelete(product)}
                >
                  <img src={deleteIcon} alt="" width={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredProducts.length === 0 && <p>کالایی یافت نشد</p>}

      {isAddOpen && (
        <AddProductModal
          onClose={() => setIsAddOpen(false)}
          onAdded={() => setReload(reload + 1)}
        />
      )}

      {productToEdit && (
        <EditProductModal
          product={productToEdit}
          onClose={() => setProductToEdit(null)}
          onEdited={() => setReload(reload + 1)}
        />
      )}

      {productToDelete && (
        <div className={styles.overlay}>
          <div className={styles.modal}>
            <img className={styles.modalImage} src={deleteImage} alt="" />
            <p>آیا از حذف این محصول مطمئنید؟</p>
            <div className={styles.modalButtons}>
              <button className={styles.confirm} onClick={handleDelete}>
                حذف
              </button>
              <button onClick={() => setProductToDelete(null)}>لغو</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductsPage;
