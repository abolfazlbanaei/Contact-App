import React, { useState, useMemo } from "react";
import styles from "./App.module.css";
import { initialContacts } from "./data/initialContacts";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";
import ConfirmModal from "./components/ConfirmModal";
import Footer from "./components/Footer";

const generateUniqueId = () =>
  Date.now().toString(36) + Math.random().toString(36).substr(2);

const App = () => {
  const [contacts, setContacts] = useState(initialContacts);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedContactIds, setSelectedContactIds] = useState([]);
  const [editingContact, setEditingContact] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [modalData, setModalData] = useState({
    isOpen: false,
    title: "",
    message: "",
    onConfirm: () => {},
    onCancel: () => {},
  });

  const handleAddOrUpdateContact = (newContactData) => {
    const updatedContacts = editingContact
      ? contacts.map((contact) =>
          contact.id === editingContact.id
            ? { ...contact, ...newContactData }
            : contact
        )
      : [{ ...newContactData, id: generateUniqueId() }, ...contacts];

    setContacts(updatedContacts);
    setEditingContact(null);
    setIsFormOpen(false);
  };

  const handleDeleteContact = (idToDelete) => {
    const contactName =
      contacts.find((c) => c.id === idToDelete)?.firstName || "این مخاطب";

    setModalData({
      isOpen: true,
      title: "تأیید حذف",
      message: `آیا مطمئن هستید که می‌خواهید مخاطب ${contactName} را حذف کنید؟`,
      onConfirm: () => {
        setContacts(contacts.filter((contact) => contact.id !== idToDelete));
        setSelectedContactIds(
          selectedContactIds.filter((id) => id !== idToDelete)
        );
        setModalData({ ...modalData, isOpen: false });
      },
      onCancel: () => setModalData({ ...modalData, isOpen: false }),
    });
  };

  const handleEditClick = (idToEdit) => {
    const contact = contacts.find((c) => c.id === idToEdit);
    setEditingContact(contact);
    setIsFormOpen(true);
  };

  const handleFormCancel = () => {
    setIsFormOpen(false);
    setEditingContact(null);
  };

  const handleToggleSelect = (contactId) => {
    selectedContactIds.includes(contactId)
      ? setSelectedContactIds(
          selectedContactIds.filter((id) => id !== contactId)
        )
      : setSelectedContactIds([...selectedContactIds, contactId]);
  };

  const handleBulkDelete = () => {
    selectedContactIds.length === 0
      ? null
      : setModalData({
          isOpen: true,
          title: "حذف گروهی",
          message: `آیا مطمئن هستید که می‌خواهید ${selectedContactIds.length} مخاطب انتخاب شده را حذف کنید؟ این عمل برگشت‌ناپذیر است.`,
          onConfirm: () => {
            setContacts(
              contacts.filter(
                (contact) => !selectedContactIds.includes(contact.id)
              )
            );
            setSelectedContactIds([]);
            setModalData({ ...modalData, isOpen: false });
          },
          onCancel: () => setModalData({ ...modalData, isOpen: false }),
        });
  };

  const filteredContacts = useMemo(() => {
    return !searchTerm
      ? contacts
      : contacts.filter((contact) => {
          const lowerCaseSearch = searchTerm.toLowerCase();
          return (
            contact.firstName.toLowerCase().includes(lowerCaseSearch) ||
            contact.lastName.toLowerCase().includes(lowerCaseSearch) ||
            contact.email.toLowerCase().includes(lowerCaseSearch)
          );
        });
  }, [contacts, searchTerm]);

  return (
    <>
      <Navbar />

      <main className={styles.container}>
        <h1 className={styles.mainTitle}>مدیریت مخاطبین</h1>

        <Header
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onAddClick={() => {
            setIsFormOpen(true);
            setEditingContact(null);
          }}
          selectedCount={selectedContactIds.length}
          onBulkDelete={handleBulkDelete}
        />
        {isFormOpen ? (
          <ContactForm
            initialValues={editingContact}
            onSubmit={handleAddOrUpdateContact}
            onCancel={handleFormCancel}
          />
        ) : null}

        <ContactList
          contacts={filteredContacts}
          selectedContactIds={selectedContactIds}
          onToggleSelect={handleToggleSelect}
          onEdit={handleEditClick}
          onDelete={handleDeleteContact}
        />
      </main>
      <Footer />
      <ConfirmModal
        isOpen={modalData.isOpen}
        title={modalData.title}
        message={modalData.message}
        onConfirm={modalData.onConfirm}
        onCancel={modalData.onCancel}
      />
    </>
  );
};

export default App;
