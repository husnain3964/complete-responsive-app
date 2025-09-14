import React from "react";
import "./contact.css";
import theme from "../../assets/theme_pattern.svg";
import mailIcon from "../../assets/mail_icon.svg";
// import locationIcon from "../../assets/location_icon.svg";
import callIcon from "../../assets/call_icon.svg";
function Contact() {
  return (
    <div className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
        <img src={theme} alt="" />
      </div>
      <div className="contact-section">
        <div className="contact-left">
          <h1>let's talk</h1>
          <p>
            I'm currently available to take on new projects, so feel free to
            send me a message about anything that you want me to work on. you
            can contact me anytime
          </p>
          <div className="contact-details">
            <div className="cotact-details">
              <img src={mailIcon} alt="" />
              <p>husnain3964@gmail.com</p>
            </div>
            <div className="cotact-details">
              <img src={callIcon} alt="" />
              <p>0324-2356252</p>
            </div>
          </div>
        </div>
        <form action="" className="contact-right">
          <label htmlFor="">Your name</label>
          <input type="text"  name="name" placeholder="Put your name" />
          <label htmlFor="">your email</label>
          <input type="email"  name="email" placeholder="Put your email" />
          <label htmlFor="">writ your message</label>
          <textarea type="text" name="message"  rows='8' placeholder="write your message" />
          <button  type="submit" className="contact-submit">submit</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
