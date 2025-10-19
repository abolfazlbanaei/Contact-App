import React from "react";
import styles from "./ContactItem.module.css";

const ContactItem = ({
  contact,
  isSelected,
  onToggleSelect,
  onEdit,
  onDelete,
}) => {
  return (
    <li className={`${styles.item} ${isSelected ? styles.selected : ""}`}>
      <div className={styles.checkboxContainer}>
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(contact.id)}
          className={styles.checkbox}
        />
      </div>
      <div className={styles.info}>
        <div className={styles.name}>
          {contact.firstName} {contact.lastName}
        </div>
        <div className={styles.details}>
          <span className={styles.email}>{contact.email}</span>
          {contact.phone && (
            <span className={styles.phone}> | {contact.phone}</span>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <button
          onClick={() => onEdit(contact.id)}
          className={`${styles.button} ${styles.editButton}`}
          title="ویرایش"
        >
          <span role="img" aria-label="edit">
            ✏️
          </span>
        </button>
        <button
          onClick={() => onDelete(contact.id)}
          className={`${styles.button} ${styles.deleteButton}`}
          title="حذف"
        >
          <span role="img" aria-label="delete">
            🗑️
          </span>
        </button>
      </div>
    </li>
  );
};

export default ContactItem;
