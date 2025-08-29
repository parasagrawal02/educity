import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const contact = () => {

 const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "442a808f-a648-4071-8909-cad85b1869ca");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
      
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div className='contact' id='Contact'>
        <div className="contact-col">
            <h3>Send us a message <img src={msg_icon} alt="" /></h3>
            <p>feel free to ask your questions we are always avilable for you</p>
            <ul>
                <li><img src={mail_icon} alt="" />Contact@Parasagrawal.io</li>
                <li><img src={phone_icon} alt="" />+91 983-723-5627</li>
                <li><img src={location_icon} alt="" />108 tatva darshi vatika <br /> Navada, Mathura</li>
            </ul>
        </div>
        <div className='contact-col'>
          <form onSubmit={onSubmit}>
            <label>Your Name</label>
            <input type='text' name='name' placeholder='Enter Your name' required/>
            <label>Phone no.</label>
            <input type='tel' name='phone ' placeholder='Enter phone number' required/>
            <label>Type your message</label>
            <textarea name="message" rows='6' placeholder='Enter your message' required></textarea>
            <button type="submit" className='btn dark-btn'>submit <img src={white_arrow} alt="" /></button>

          </form>
          <span>{result}</span>
        </div>
    </div>
  )
}

export default contact
