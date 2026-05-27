"use client"
import { useState } from "react"
import type React from "react"

import styles from "./contact.module.css"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Create a payload to send to the backend service
  const submissionData = {
    ...formData,
    access_key: "f91d762f-aa7b-49f3-87f6-32493d23820d", // Paste your Web3Forms access key here
    from_name: "Design.Hub"
  };

    try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify(submissionData)
    });

    const result = await response.json();

    if (result.success) {
      alert("Thank you for your message! I'll get back to you soon.");
      // Clear out the form inputs on success
      setFormData({ name: "", email: "", subject: "", message: "" });
    } else {
      alert("Something went wrong. Please try again.");
    }
  } catch (error) {
    console.error("Submission error:", error);
    alert("Failed to send message. Please check your internet connection.");
  }
  }

  return (
    <section id="contact" className={styles.contact}>
      <div className="container">
        <h2 className="section-title">Contact Me</h2>
        <div className={styles.content}>
          <div className={styles.info}>
            <h3>Get In Touch</h3>
            <p>
              I'm interested in freelance opportunities – especially ambitious or large projects. However, if you have
              other requests or questions, don't hesitate to contact me using the form.
            </p>
            <div className={styles.contactInfo}>
              <div className={styles.contactItem}>
                <div className={styles.icon}>📍</div>
                <div>
                  <h4>Location</h4>
                  <p>Davao City, Philippines</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.icon}>📧</div>
                <div>
                  <h4>Email</h4>
                  <p>f.elarcosa02@gmail.com</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.icon}>📱</div>
                <div>
                  <h4>Phone</h4>
                  <p>+63 9267521534</p>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.formContainer}>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={styles.formGroup}>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
