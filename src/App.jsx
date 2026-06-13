import React from 'react'
import emailjs from 'emailjs-com';
import './App.css'

const SERVICE_ID = "service_*******";
const TEMPLATE_ID = "template_*******";
const PUBLIC_KEY = "****************";

function App() {

    const handleOnSubmit = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(SERVICE_ID, TEMPLATE_ID, e.target, PUBLIC_KEY)
            .then(
                (result) => {
                    console.log(result.text);
                    alert("Message Sent Successfully!");
                },
                (error) => {
                    console.log(error.text);
                    alert("Something went wrong!");
                }
            );

        e.target.reset();
    };

    return (
        <div
            style={{
                width: '100vw',
                height: '100vh',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center'
            }}
        >
            <form className="formContainer" onSubmit={handleOnSubmit}>

                <h2>Send me a message. Let's have a chat!</h2>

                <div className="formElement">
                    <label htmlFor="from_name">Name</label>

                    <input
                        type="text"
                        id="from_name"
                        name="from_name"
                        placeholder="Your name.."
                        required
                    />
                </div>

                <div className="formElement">
                    <label htmlFor="from_email">E-mail</label>

                    <input
                        type="email"
                        id="from_email"
                        name="from_email"
                        placeholder="Your email.."
                        required
                    />
                </div>

                <div className="formElement">
                    <label htmlFor="message">Message</label>

                    <textarea
                        id="message"
                        name="message"
                        rows="8"
                        placeholder="Your message.."
                        required
                    />
                </div>

                <button type="submit" className="formButton">
                    Submit
                </button>

            </form>
        </div>
    )
}

export default App;  