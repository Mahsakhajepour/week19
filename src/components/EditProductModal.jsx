import styles from "./AddProductModal.module.css";

function EditProductModal({ product, onClose }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal} dir="rtl">
        <h2>ویرایش اطلاعات</h2>

        <label htmlFor="name">نام کالا</label>
        <input id="name" type="text" defaultValue={product.name} />

        <label htmlFor="quantity">تعداد موجودی</label>
        <input id="quantity" type="number" defaultValue={product.quantity} />

        <label htmlFor="price">قیمت</label>
        <input id="price" type="number" defaultValue={product.price} />

        <div className={styles.buttons}>
          <button type="button" className={styles.submit}>
            ثبت اطلاعات
          </button>
          <button type="button" onClick={onClose}>
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditProductModal;
