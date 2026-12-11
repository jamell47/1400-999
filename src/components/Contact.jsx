import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MessageSquare, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    budget: '',
    timeline: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [formType, setFormType] = useState('contact');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contact-info',
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.contact-info', start: 'top 80%', toggleActions: 'play none none reverse' } }
      );
      gsap.fromTo('.contact-form-wrapper',
        { x: 50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.contact-form-wrapper', start: 'top 80%', toggleActions: 'play none none reverse' } }
      );
      gsap.fromTo('.contact-tabs button',
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.contact-tabs', start: 'top 80%', toggleActions: 'play none none reverse' } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (formType === 'project') {
      if (!formData.service) newErrors.service = 'Please select a service';
      if (!formData.message.trim()) newErrors.message = 'Project details are required';
    } else {
      if (!formData.message.trim()) newErrors.message = 'Message is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitStatus('loading');

    const whatsappNumber = '254116144095';
    const subject = formType === 'project' ? 'Project Enquiry' : 'General Enquiry';
    const message = formType === 'project'
      ? `*New Project Enquiry*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone || 'Not provided'}\n*Company:* ${formData.company || 'Not provided'}\n*Service:* ${formData.service}\n*Budget:* ${formData.budget || 'Not specified'}\n*Timeline:* ${formData.timeline || 'Not specified'}\n\n*Details:*\n${formData.message}`
      : `*New Contact Enquiry*\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Phone:* ${formData.phone || 'Not provided'}\n*Company:* ${formData.company || 'Not provided'}\n\n*Message:*\n${formData.message}`;

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    try {
      window.open(whatsappUrl, '_blank');
      setSubmitStatus('success');
      setFormData({
        name: '', email: '', phone: '', company: '',
        service: '', budget: '', timeline: '', message: ''
      });
    } catch {
      setSubmitStatus('error');
    }
  };

  const contactMethods = [
    { icon: MessageSquare, label: 'WhatsApp', value: '+254 116 144 095', href: 'https://wa.me/254116144095', description: 'Fastest response time' },
    { icon: Mail, label: 'Email', value: 'allaboutdennis945@gmail.com', href: 'mailto:allaboutdennis945@gmail.com', description: 'Usually within 24 hours' },
    { icon: Phone, label: 'Call Us', value: '+254 116 144 095', href: 'tel:+254116144095', description: 'Business hours: 9am-6pm EAT' },
    { icon: MapPin, label: 'Visit Us', value: 'Nairobi, Kenya', href: '#', description: 'By appointment only' }
  ];

  return (
    <section id="contact" ref={sectionRef} className="contact section" aria-labelledby="contact-title">
      <div className="container">
        <header className="section-header reveal">
          <span className="section-label">Get In Touch</span>
          <h2 id="contact-title" className="section-title">Start a Conversation</h2>
          <p className="section-description">
            Have a project in mind? Need a quotation? Just want to say hello? We'd love to hear from you.
          </p>
        </header>

        <div className="contact-grid">
          <div className="contact-info reveal-left">
            <h3 className="contact-info-title">Let's Build Something</h3>
            <p className="contact-info-text">
              Every great project starts with a conversation. Tell us about your challenges, your goals, and your vision. We'll respond within 24 hours with initial thoughts and next steps.
            </p>

            <div className="contact-methods">
              {contactMethods.map((method, i) => (
                <a
                  key={method.label}
                  href={method.href}
                  className="contact-method"
                  target={method.href.startsWith('http') ? '_blank' : undefined}
                  rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  style={{ '--index': i }}
                >
                  <div className="method-icon">
                    <method.icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="method-content">
                    <span className="method-label">{method.label}</span>
                    <span className="method-value">{method.value}</span>
                    <span className="method-desc">{method.description}</span>
                  </div>
                </a>
              ))}
            </div>

            <div className="contact-social">
              <h4>Follow Our Work</h4>
              <div className="social-links">
                <a href="https://linkedin.com/company/advenware-systems" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="https://github.com/advenware" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
                  <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
                </a>
                <a href="https://twitter.com/advenware" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
                  <svg viewBox="0 0 24 24" fill="currentColor" width={20} height={20}><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z"/></svg>
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper reveal-right">
            <div className="contact-tabs" role="tablist" aria-label="Form type">
              <button
                role="tab"
                aria-selected={formType === 'contact'}
                aria-controls="contact-panel"
                id="contact-tab-contact"
                className={`tab-btn ${formType === 'contact' ? 'active' : ''}`}
                onClick={() => setFormType('contact')}
              >
                General Enquiry
              </button>
              <button
                role="tab"
                aria-selected={formType === 'project'}
                aria-controls="project-panel"
                id="contact-tab-project"
                className={`tab-btn ${formType === 'project' ? 'active' : ''}`}
                onClick={() => setFormType('project')}
              >
                Project Enquiry
              </button>
            </div>

            <form ref={formRef} onSubmit={handleSubmit} className="contact-form" noValidate>
              {formType === 'contact' && (
                <div id="contact-panel" role="tabpanel" aria-labelledby="contact-tab-contact">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? 'error' : ''}
                        placeholder="John Doe"
                        required
                        autoComplete="name"
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'error' : ''}
                        placeholder="john@company.com"
                        required
                        autoComplete="email"
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254 7XX XXX XXX"
                        autoComplete="tel"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="company">Company</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Company Name"
                        autoComplete="organization"
                      />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className={errors.message ? 'error' : ''}
                      placeholder="Tell us how we can help..."
                      rows={5}
                      required
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>
                </div>
              )}

              {formType === 'project' && (
                <div id="project-panel" role="tabpanel" aria-labelledby="contact-tab-project">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={errors.name ? 'error' : ''}
                        placeholder="John Doe"
                        required
                        autoComplete="name"
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={errors.email ? 'error' : ''}
                        placeholder="john@company.com"
                        required
                        autoComplete="email"
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254 7XX XXX XXX"
                        autoComplete="tel"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="company">Company</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Company Name"
                        autoComplete="organization"
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="service">Service Required *</label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={errors.service ? 'error' : ''}
                        required
                      >
                        <option value="">Select a service</option>
                        <option value="Website Development">Website Development</option>
                        <option value="Mobile Application Development">Mobile Application Development</option>
                        <option value="Business Management Systems">Business Management Systems</option>
                        <option value="Point of Sale Systems">Point of Sale Systems</option>
                        <option value="Custom Software Development">Custom Software Development</option>
                        <option value="SaaS Solutions">SaaS Solutions</option>
                        <option value="Digital Transformation">Digital Transformation</option>
                      </select>
                      {errors.service && <span className="form-error">{errors.service}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="budget">Budget Range</label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                      >
                        <option value="">Select budget range</option>
                        <option value="Under KES 100,000">Under KES 100,000</option>
                        <option value="KES 100,000 - 300,000">KES 100,000 - 300,000</option>
                        <option value="KES 300,000 - 600,000">KES 300,000 - 600,000</option>
                        <option value="KES 600,000 - 1,000,000">KES 600,000 - 1,000,000</option>
                        <option value="KES 1,000,000 - 2,000,000">KES 1,000,000 - 2,000,000</option>
                        <option value="Over KES 2,000,000">Over KES 2,000,000</option>
                        <option value="Not sure yet">Not sure yet</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="timeline">Desired Timeline</label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                    >
                      <option value="">Select timeline</option>
                      <option value="ASAP (1-2 months)">ASAP (1-2 months)</option>
                      <option value="3-6 months">3-6 months</option>
                      <option value="6-12 months">6-12 months</option>
                      <option value="12+ months">12+ months</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Project Details *</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className={errors.message ? 'error' : ''}
                      placeholder="Describe your project, goals, requirements, and any specific features you need..."
                      rows={6}
                      required
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>
                </div>
              )}

              <button type="submit" className="btn btn-primary btn-full focus-ring" disabled={submitStatus === 'loading'}>
                {submitStatus === 'loading' && <Loader2 size={18} strokeWidth={2} className="btn-spinner" />}
                {submitStatus === 'loading' ? 'Opening WhatsApp...' : 'Send via WhatsApp'}
                <Send size={18} strokeWidth={2} />
              </button>

              {submitStatus === 'success' && (
                <div className="form-success">
                  <CheckCircle size={20} strokeWidth={2} />
                  <span>Message prepared! Complete the conversation on WhatsApp.</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="form-error-message">
                  <AlertCircle size={20} strokeWidth={2} />
                  <span>Could not open WhatsApp. Please contact us directly at +254 116 144 095</span>
                </div>
              )}

              <p className="form-note">
                By submitting, you agree to be contacted via WhatsApp. We respect your privacy and never share your data.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}