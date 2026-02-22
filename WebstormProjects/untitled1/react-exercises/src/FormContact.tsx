import {useState} from "react";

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
        const { name, value } = e.target;
        setFormData({...formData, [name]: value});
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setErrors(prev => ({...prev, [name]: validateField(name, value)}));
    };

    const validateField = (fieldName, value) => {
        let error = '';

        if (fieldName === 'name' && value.length < 2) {
            error = 'Le nom doit faire au moins 2 caractères';
        }
        if (fieldName === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            error = 'Email invalide';
        }
        if (fieldName === 'phone' && !/^0[1-9]\d{8}$/.test(value)) {
            error = 'Téléphone invalide';
        }
        if (fieldName === 'message' && value.length < 10) {
            error = 'Le message doit faire au moins 10 caractères';
        }

        return error;
    };

    const isFormValid = () => {
        return Object.keys(formData).every(fieldName => {
            return !validateField(fieldName, formData[fieldName]);
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isFormValid()) {
            setSubmitSuccess(true);
            setFormData({ name: '', email: '', phone: '', message: '' });
        }
    };

    return (
        <div>
            {submitSuccess && <p>Envoyé avec succès !</p>}
            <form onSubmit={handleSubmit}>
                <input type="text" name="name" value={formData.name} placeholder="Nom" onChange={handleChange} onBlur={handleBlur}/>
                {errors.name && <p>{errors.name}</p>}

                <input type="email" name="email" value={formData.email} placeholder="Email" onChange={handleChange} onBlur={handleBlur}/>
                {errors.email && <p>{errors.email}</p>}

                <input type="tel" name="phone" value={formData.phone} placeholder="Téléphone" onChange={handleChange} onBlur={handleBlur}/>
                {errors.phone && <p>{errors.phone}</p>}

                <input type="textarea" name="message" value={formData.message} placeholder="Message" onChange={handleChange} onBlur={handleBlur}/>
                {errors.message && <p>{errors.message}</p>}

                <button type="submit" disabled={!isFormValid()}>Envoyer</button>
            </form>
        </div>
    );
}

export default ContactForm;