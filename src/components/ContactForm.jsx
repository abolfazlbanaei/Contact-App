import React, { useState, useEffect } from "react";
import styles from "./ContactForm.module.css";

const ContactForm = ({ initialValues, onSubmit, onCancel }) => {
  const isEditing = !!initialValues;

  const [formState, setFormState] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({});
  useEffect(() => {
    isEditing
      ? setFormState(initialValues)
      : setFormState({ firstName: "", lastName: "", email: "", phone: "" });
  }, [initialValues, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState({ ...formState, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    const emailRegex = /\S+@\S+\.\S+/;

    if (!formState.firstName.trim()) newErrors.firstName = "نام الزامی است.";
    if (!formState.lastName.trim())
      newErrors.lastName = "نام خانوادگی الزامی است.";
    if (!formState.email.trim()) newErrors.email = "ایمیل الزامی است.";
    else if (!emailRegex.test(formState.email))
      newErrors.email = "فرمت ایمیل نامعتبر است.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formState);
      !isEditing &&
        setFormState({ firstName: "", lastName: "", email: "", phone: "" });
    }
  };

  const formTitle = isEditing ? "ویرایش مخاطب" : "افزودن مخاطب جدید";
  const submitText = isEditing ? "ذخیره تغییرات" : "افزودن";

  return (
    <div className={styles.formContainer}>
      <h2 className={styles.formTitle}>{formTitle}</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="firstName">نام *</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            value={formState.firstName}
            onChange={handleChange}
            className={`${styles.input} ${
              errors.firstName ? styles.inputError : ""
            }`}
          />
          {errors.firstName && (
            <span className={styles.errorText}>{errors.firstName}</span>
          )}
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="lastName">نام خانوادگی *</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            value={formState.lastName}
            onChange={handleChange}
            className={`${styles.input} ${
              errors.lastName ? styles.inputError : ""
            }`}
          />
          {errors.lastName && (
            <span className={styles.errorText}>{errors.lastName}</span>
          )}
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="email">ایمیل *</label>
          <input
            id="email"
            name="email"
            type="text"
            value={formState.email}
            onChange={handleChange}
            className={`${styles.input} ${
              errors.email ? styles.inputError : ""
            }`}
          />
          {errors.email && (
            <span className={styles.errorText}>{errors.email}</span>
          )}
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="phone">تلفن (اختیاری)</label>
          <input
            id="phone"
            name="phone"
            type="text"
            value={formState.phone}
            onChange={handleChange}
            className={styles.input}
          />
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            onClick={onCancel}
            className={styles.cancelButton}
          >
            {isEditing ? "انصراف" : "پاک کردن فرم"}
          </button>
          <button type="submit" className={styles.submitButton}>
            {submitText}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
