import React from 'react'
import "./contact.css"

function Contact() {
  return (
    <div className="contact">
      <div className="contact-card">
        <h1>Contact Us</h1>
        <p>We’d love to hear from you. Send us a message and we’ll get back soon.</p>
        <form className="contact-form" action=" https://formspree.io/f/xykglnqd " method="POST">
          <label>
            Name
            <input type="text" placeholder="Enter Your Name ... " name='username' required />
          </label>
          <label>
            Email
            <input type="email" placeholder="Enter Your Email" name='email' required />
          </label>
          <label>
            Message
            <textarea name="message" placeholder="Message" required></textarea>
          </label>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Contact
