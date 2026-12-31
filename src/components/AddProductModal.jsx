import { useState } from "react";
import styles from "./AddProductModal.module.css";

function AddProductModal({ onClose, onAdded }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || quantity === "" || price === "") {
      setError("همه‌ی فیلدها را پر کنید");
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          name: name.trim(),
          quantity: Number(quantity),
          price: Number(price),
        }),
      });

      if (!res.ok) {
        setError("ثبت نشد، دوباره وارد حساب شوید");
        return;
      }

      onAdded();
      onClose();
    } catch {
      setError("ارتباط با سرور برقرار نشد");
    }
  };

  return (
    <div className={styles.overlay}>
      <form className={styles.modal} dir="rtl" onSubmit={handleSubmit}>
        <h2>ایجاد محصول جدید</h2>

        <label htmlFor="name">نام کالا</label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label htmlFor="quantity">تعداد موجودی</label>
        <input
          id="quantity"
          type="number"
          min="0"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <label htmlFor="price">قیمت</label>
        <input
          id="price"
          type="number"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {error && <p role="alert">{error}</p>}

        <div className={styles.buttons}>
          <button type="submit" className={styles.submit}>
            ایجاد
          </button>
          <button type="button" onClick={onClose}>
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddProductModal;
