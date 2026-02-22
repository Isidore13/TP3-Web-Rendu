import { useState } from "react";

function Step1({ data, onUpdate, onNext, isStepValid, errors }) {
    return (
        <div>
            <h3>Informations personnelles</h3>

            <label>Nom</label>
            <input
                type="text"
                value={data.name}
                placeholder="Votre nom"
                onChange={e => onUpdate('name', e.target.value)}
            />
            {errors.name && <p>{errors.name}</p>}

            <label>Email</label>
            <input
                type="email"
                value={data.email}
                placeholder="votre@email.com"
                onChange={e => onUpdate('email', e.target.value)}
            />
            {errors.email && <p>{errors.email}</p>}

            <button onClick={onNext} disabled={!isStepValid(1)}>Suivant →</button>
        </div>
    );
}

function Step2({ data, onUpdate, onNext, onPrev, isStepValid, errors }) {
    return (
        <div>
            <h3>Informations du compte</h3>

            <label>Nom d'utilisateur</label>
            <input
                type="text"
                value={data.username}
                placeholder="Identifiant"
                onChange={e => onUpdate('username', e.target.value)}
            />
            {errors.username && <p>{errors.username}</p>}

            <label>Mot de passe</label>
            <input
                type="password"
                value={data.password}
                placeholder="Min. 8 caractères"
                onChange={e => onUpdate('password', e.target.value)}
            />
            {errors.password && <p>{errors.password}</p>}

            <label>Confirmation du mot de passe</label>
            <input
                type="password"
                value={data.confirmPassword}
                placeholder="Répétez le mot de passe"
                onChange={e => onUpdate('confirmPassword', e.target.value)}
            />
            {errors.confirmPassword && <p>{errors.confirmPassword}</p>}

            <button onClick={onPrev}>← Précédent</button>
            <button onClick={onNext} disabled={!isStepValid(2)}>Suivant →</button>
        </div>
    );
}

function Step3({ data, onUpdate, onNext, onPrev, isStepValid, errors }) {
    return (
        <div>
            <h3>Préférences</h3>

            <label>
                <input
                    type="checkbox"
                    checked={data.newsletter}
                    onChange={e => onUpdate('newsletter', e.target.checked)}
                />
                S'abonner à la newsletter
            </label>

            <br />

            <label>Rôle</label>
            <select
                value={data.role}
                onChange={e => onUpdate('role', e.target.value)}
            >
                <option value="">-- Veuillez choisir un rôle --</option>
                <option value="user">Utilisateur</option>
                <option value="admin">Admin</option>
            </select>
            {errors.role && <p>{errors.role}</p>}

            <button onClick={onPrev}>← Précédent</button>
            <button onClick={onNext} disabled={!isStepValid(3)}>Terminer →</button>
        </div>
    );
}

function Step4({ data, onPrev, onSubmit }) {
    return (
        <div>
            <h3>Récapitulatif</h3>
            <p><strong>Nom :</strong> {data.name}</p>
            <p><strong>Email :</strong> {data.email}</p>
            <p><strong>Nom d'utilisateur :</strong> {data.username}</p>
            <p><strong>Mot de passe :</strong> {'•'.repeat(data.password.length)}</p>
            <p><strong>Newsletter :</strong> {data.newsletter ? 'Oui' : 'Non'}</p>
            <p><strong>Rôle :</strong> {data.role === 'admin' ? 'Admin' : 'Utilisateur'}</p>

            <button onClick={onPrev}>← Précédent</button>
            <button onClick={onSubmit}>✓ Soumettre</button>
        </div>
    );
}

function MultiStepForm() {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        username: '',
        password: '',
        confirmPassword: '',
        newsletter: false,
        role: ''
    });
    const [errors, setErrors] = useState({});

    const TOTAL_STEPS = 4;

    const nextStep = () => setStep(prev => prev + 1);
    const prevStep = () => setStep(prev => prev - 1);

    const updateFormData = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        setErrors(prev => ({ ...prev, [field]: '' }));
    };

    const isStepValid = (currentStep) => {
        if (currentStep === 1)
            return formData.name.length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
        if (currentStep === 2)
            return formData.username.length >= 3 &&
                formData.password.length >= 8 &&
                formData.confirmPassword === formData.password;
        if (currentStep === 3)
            return formData.role !== '';
        return true;
    };

    const validateStep = (currentStep) => {
        const newErrors = {};

        if (currentStep === 1) {
            if (!formData.name || formData.name.length < 2)
                newErrors.name = 'Le nom doit faire au moins 2 caractères';
            if (!formData.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
                newErrors.email = 'Email invalide';
        }
        if (currentStep === 2) {
            if (!formData.username || formData.username.length < 3)
                newErrors.username = "L'identifiant doit faire au moins 3 caractères";
            if (!formData.password || formData.password.length < 8)
                newErrors.password = 'Le mot de passe doit faire au moins 8 caractères';
            if (formData.confirmPassword !== formData.password)
                newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
        }
        if (currentStep === 3) {
            if (!formData.role)
                newErrors.role = 'Veuillez sélectionner un rôle';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validateStep(step)) nextStep();
    };

    const handleSubmit = () => {
        alert('Formulaire soumis avec succès !');
        console.log('Données soumises :', formData);
    };

    return (
        <div>
            <h2>Étape {step} / {TOTAL_STEPS}</h2>

            {step === 1 && <Step1 data={formData} onUpdate={updateFormData} onNext={handleNext} isStepValid={isStepValid} errors={errors} />}
            {step === 2 && <Step2 data={formData} onUpdate={updateFormData} onNext={handleNext} onPrev={prevStep} isStepValid={isStepValid} errors={errors} />}
            {step === 3 && <Step3 data={formData} onUpdate={updateFormData} onNext={handleNext} onPrev={prevStep} isStepValid={isStepValid} errors={errors} />}
            {step === 4 && <Step4 data={formData} onPrev={prevStep} onSubmit={handleSubmit} />}
        </div>
    );
}

export default MultiStepForm;
