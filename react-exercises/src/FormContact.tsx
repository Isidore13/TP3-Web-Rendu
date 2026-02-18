import {useState} from "react";


interface Mail{
    name: string;
    email: string;
    phone: number;
    message: string;
}

function ContactForm() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const handleChange = (e) => {
        
        e => setFormData(e.target.value)
    };

    const validateField = (fieldName, value) => {
        // Votre code
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Votre code
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" value={formData.name} placeholder="Nom" onChange={handleChange} minLength={2} required/>
            <br/>
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" required/>
            <br/>
            <input type="tel" name="telephone" value={formData.phone} onChange={handleChange} placeholder="Téléphone" required/>
            <br/>
            <input type="textarea" value={formData.message} placeholder="Message" onChange={handleChange} minLength={10} required/>
        </form>
    );
}

export default ContactForm
