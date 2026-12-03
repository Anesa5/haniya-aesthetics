
import { useState, useEffect } from 'react';
import './Contact.css';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
    });

    const [focusedField, setFocusedField] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Google Maps Location
    const mapUrl = "https://www.google.com/maps?q=31.439148,74.283607";

    useEffect(() => {
        const handleScroll = () => {
            const elements = document.querySelectorAll('.animate-on-scroll');

            elements.forEach((element) => {
                const position = element.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.2;

                if (position < screenPosition) {
                    element.classList.add('animated');
                }
            });
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const message = `✨ NEW BEAUTY INQUIRY ✨

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Service: ${formData.service || 'Not specified'}
Message: ${formData.message}

Please respond to this inquiry.`;

        window.open(
            `https://wa.me/923104604041?text=${encodeURIComponent(message)}`,
            '_blank'
        );

        setTimeout(() => {
            setIsSubmitting(false);

            setFormData({
                name: '',
                email: '',
                phone: '',
                service: '',
                message: ''
            });
        }, 1000);
    };

    const bookAppointment = () => {
        window.open(
            'https://wa.me/923104604041?text=✨ I would like to book an appointment at Haniya-Aesthetics. Please share available slots. ✨',
            '_blank'
        );
    };

    const services = [
        "Select a service",
        "👁️ Eyebrow Services",
        "💇‍♀️ Hair Services",
        "🌸 Waxing Services",
        "💆‍♀️ Skin Care",
        "💅 Nail Services",
        "🕯️ Massage & Spa",
        "💄 Makeup Services",
        "👰 Bridal Services"
    ];

    const contactInfo = [
        {
            icon: "📍",
            title: "Visit Us",
            details: [
                "89C Main Rd, near Wapda Town, Block C2 Block C 2 Punjab Govt Housing Society, Lahore, 54000"
            ],
            color: "#FF6B8A"
        },
        {
            icon: "📞",
            title: "Call Us",
            details: ["+92 3104604041", "24/7 Support"],
            color: "#FF9EB5"
        },
        {
            icon: "⏰",
            title: "Working Hours",
            details: ["Mon-Sat: 10AM - 8PM", "Sun: 12PM - 6PM"],
            color: "#FFC0CB"
        }
    ];

    return (
        <div className="contact-page-premium">

            {/* Hero Section */}
            <div className="contact-hero-premium">

                <div className="hero-backdrop"></div>

                <div className="hero-content">

                    <div className="hero-badge">
                        ✦ LET'S CONNECT ✦
                    </div>

                    <h1>
                        We'd Love to{' '}
                        <span className="gradient-text">
                            Connect with you
                        </span>
                    </h1>

                    <p>
                        Your beauty journey begins with a conversation
                    </p>

                </div>

                <div className="hero-wave">
                    <svg
                        viewBox="0 0 1440 120"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            d="M0 32L48 42.7C96 53.3 192 74.7 288 80C384 85.3 480 74.7 576 69.3C672 64 768 64 864 69.3C960 74.7 1056 80 1152 80C1248 80 1344 53.3 1392 42.7L1440 32V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V32Z"
                            fill="#0A0A0A"
                        />
                    </svg>
                </div>

            </div>

            {/* Main Content */}
            <div className="contact-main">

                <div className="container">

                    <div className="contact-grid">

                        {/* Left Side - Contact Information */}
                        <div className="contact-info-section animate-on-scroll">

                            <div className="info-header">

                                <span className="info-badge">
                                    ✦ CONNECT WITH US ✦
                                </span>

                                <h2>
                                    Get in{' '}
                                    <span className="gradient-text">
                                        Touch
                                    </span>
                                </h2>

                                <p>
                                    Reach out to us through any of these channels
                                </p>

                            </div>

                            <div className="info-cards">

                                {contactInfo.map((info, index) => (

                                    <div
                                        key={index}
                                        className="info-card"
                                        style={{
                                            borderLeftColor: info.color
                                        }}
                                    >

                                        <div
                                            className="info-icon"
                                            style={{
                                                background: `${info.color}20`,
                                                color: info.color
                                            }}
                                        >
                                            {info.icon}
                                        </div>

                                        <div className="info-content">

                                            <h3>{info.title}</h3>

                                            {info.title === "Visit Us" ? (

                                                <a
                                                    href={mapUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="location-link"
                                                    aria-label="Open Haniya Aesthetics location on Google Maps"
                                                >
                                                    {info.details[0]}

                                                    <br />

                                                    <span className="map-link-text">
                                                        📍 View on Google Maps ↗
                                                    </span>

                                                </a>

                                            ) : (

                                                info.details.map((detail, i) => (
                                                    <p key={i}>
                                                        {detail}
                                                    </p>
                                                ))

                                            )}

                                        </div>

                                    </div>

                                ))}

                            </div>

                        </div>

                        {/* Right Side - Contact Form */}
                        <div className="contact-form-section animate-on-scroll">

                            <div className="form-header">

                                <h2>
                                    Send us a{' '}
                                    <span className="gradient-text">
                                        Message
                                    </span>
                                </h2>

                                <p>
                                    We'll get back to you within 24 hours
                                </p>

                            </div>

                            <form
                                onSubmit={handleSubmit}
                                className="premium-form"
                            >

                                {/* Name */}
                                <div className="form-group">

                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('name')}
                                        onBlur={() => setFocusedField(null)}
                                        required
                                        className={
                                            focusedField === 'name'
                                                ? 'focused'
                                                : ''
                                        }
                                    />

                                    <label className={formData.name ? 'filled' : ''}>
                                        Your Name
                                    </label>

                                    <div className="input-border"></div>

                                </div>

                                {/* Email and Phone */}
                                <div className="form-row">

                                    <div className="form-group">

                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            onFocus={() => setFocusedField('email')}
                                            onBlur={() => setFocusedField(null)}
                                            required
                                            className={
                                                focusedField === 'email'
                                                    ? 'focused'
                                                    : ''
                                            }
                                        />

                                        <label className={formData.email ? 'filled' : ''}>
                                            Email Address
                                        </label>

                                        <div className="input-border"></div>

                                    </div>

                                    <div className="form-group">

                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            onFocus={() => setFocusedField('phone')}
                                            onBlur={() => setFocusedField(null)}
                                            required
                                            className={
                                                focusedField === 'phone'
                                                    ? 'focused'
                                                    : ''
                                            }
                                        />

                                        <label className={formData.phone ? 'filled' : ''}>
                                            Phone Number
                                        </label>

                                        <div className="input-border"></div>

                                    </div>

                                </div>

                                {/* Services */}
                                <div className="form-group">

                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="service-select"
                                    >

                                        {services.map((service, index) => (

                                            <option
                                                key={index}
                                                value={
                                                    service === "Select a service"
                                                        ? ""
                                                        : service
                                                }
                                            >
                                                {service}
                                            </option>

                                        ))}

                                    </select>

                                    <div className="select-arrow">
                                        ▼
                                    </div>

                                </div>

                                {/* Message */}
                                <div className="form-group">

                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        onFocus={() => setFocusedField('message')}
                                        onBlur={() => setFocusedField(null)}
                                        rows="4"
                                        required
                                        className={
                                            focusedField === 'message'
                                                ? 'focused'
                                                : ''
                                        }
                                    ></textarea>

                                    <label className={formData.message ? 'filled' : ''}>
                                        Your Message
                                    </label>

                                    <div className="input-border"></div>

                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    className="submit-btn"
                                    disabled={isSubmitting}
                                >

                                    {isSubmitting ? (

                                        <span className="spinner">
                                            ✦
                                        </span>

                                    ) : (

                                        <>
                                            <span>Send Message</span>

                                            <svg
                                                width="20"
                                                height="20"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <path
                                                    d="M5 12H19M19 12L12 5M19 12L12 19"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                />
                                            </svg>
                                        </>

                                    )}

                                </button>

                            </form>

                        </div>

                    </div>

                    {/* Google Maps Section */}

                    {/* Floating Clinic Info Card Over Map */}
                    <div className="contact-map-section animate-on-scroll">

                        <div className="map-header">
                            <span className="info-badge">✦ FIND US ✦</span>
                            <h2>
                                Visit Our <span className="gradient-text">Clinic</span>
                            </h2>
                            <p>We look forward to welcoming you.</p>
                        </div>

                        <div className="floating-map-wrapper">

                            {/* Google Map Background */}
                            <div className="background-map">
                                <iframe
                                    src="https://www.google.com/maps?q=31.439148,74.283607&output=embed"
                                    title="Haniya Aesthetics Location"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    loading="lazy"
                                    allowFullScreen
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>

                            {/* Floating White Card */}
                            <div className="floating-clinic-card">

                                <div className="floating-card-heading">
                                    <span>✦</span>
                                    <h3>Haniya Aesthetics</h3>
                                    <p>Your Beauty, Our Passion</p>
                                </div>

                                <div className="floating-info-item">
                                    <div className="floating-icon">📍</div>
                                    <div>
                                        <h4>Our Location</h4>
                                        <p>
                                            89C Main Rd, near Wapda Town,
                                            Block C2, Lahore, 54000
                                        </p>
                                    </div>
                                </div>

                                <div className="floating-info-item">
                                    <div className="floating-icon">📞</div>
                                    <div>
                                        <h4>Phone Number</h4>
                                        <a href="tel:+923104604041">
                                            +92 3104604041
                                        </a>
                                    </div>
                                </div>

                                <div className="floating-info-item">
                                    <div className="floating-icon">⏰</div>
                                    <div>
                                        <h4>Opening Hours</h4>
                                        <p>Monday - Sunday</p>
                                        <strong>10:00 AM - 8:00 PM</strong>
                                    </div>
                                </div>

                                <a
                                    href="https://www.google.com/maps/dir/?api=1&destination=31.439148,74.283607"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="floating-directions-btn"
                                >
                                    Get Directions →
                                </a>

                            </div>
                        </div>
                    </div>


                </div>

            </div>

            {/* CTA Section */}
            <div className="contact-cta-premium">

                <div className="cta-pattern"></div>

                <div className="cta-content">

                    <h2>
                        Ready to Experience{' '}
                        <span className="gradient-text">
                            Luxury Beauty?
                        </span>
                    </h2>

                    <p>
                        Book your appointment now and get 10% off on your first service
                    </p>

                    <button
                        className="cta-book-btn"
                        onClick={bookAppointment}
                    >
                        Book Your Appointment
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Contact;
