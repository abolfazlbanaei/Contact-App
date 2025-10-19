import React from 'react';
import ContactItem from './ContactItem';
import styles from './ContactList.module.css';

const ContactList = ({
  contacts,
  selectedContactIds,
  onToggleSelect,
  onEdit,
  onDelete,
}) => {
  return contacts.length === 0 ? (
    <p className={styles.emptyMessage}>
      مخاطبی یافت نشد. می‌توانید با استفاده از فرم بالا یک مخاطب جدید اضافه کنید.
    </p>
  ) : (
    <ul className={styles.list}>
      {contacts.map((contact) => (
        <ContactItem
          key={contact.id}
          contact={contact}
          isSelected={selectedContactIds.includes(contact.id)}
          onToggleSelect={onToggleSelect}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default ContactList;