import React from "react";
import styles from "./Header.module.css";

const Header = ({
  searchTerm,
  onSearchChange,
  onAddClick,
  selectedCount,
  onBulkDelete,
}) => {
  const isSelected = selectedCount > 0;

  return (
    <div className={styles.header}>
      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="جستجو بر اساس نام، نام خانوادگی یا ایمیل..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.actions}>
        <button
          onClick={onBulkDelete}
          disabled={!isSelected}
          className={`${styles.button} ${styles.bulkDeleteButton} ${
            isSelected ? styles.active : ""
          }`}
        >
          حذف {isSelected ? `${selectedCount} مورد` : "انتخاب‌شده"}
        </button>
        <button
          onClick={onAddClick}
          className={`${styles.button} ${styles.addButton}`}
        >
          <span role="img" aria-label="add">
            ➕
          </span>{" "}
          افزودن مخاطب
        </button>
      </div>
    </div>
  );
};

export default Header;
