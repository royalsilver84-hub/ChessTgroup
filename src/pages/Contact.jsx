import React, { useState } from 'react';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData);

    try {
      // 🔹 Replace this with your actual API call
      // await fetch('/api/contact', { method: 'POST', body: JSON.stringify(data), headers: { 'Content-Type': 'application/json' } });
      
      // Simulate network delay for demo
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSubmitStatus('success');
      e.target.reset(); // Reset form fields
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="inner-page">
      {/* ✅ Success/Error Banner */}
      {submitStatus === 'success' && (
        <div className="container" style={{ marginBottom: '24px' }}>
          <div style={{
            padding: '16px 20px',
            background: 'linear-gradient(135deg, #2A9D8F, #1D3557)',
            color: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{ fontSize: '1.4rem' }}>✅</span>
            <div>
              <strong>Message sent successfully!</strong>
              <p style={{ margin: '4px 0 0', opacity: 0.95 }}>
                We've received your inquiry and will contact you within 24 hours.
              </p>
            </div>
          </div>
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="container" style={{ marginBottom: '24px' }}>
          <div style={{
            padding: '16px 20px',
            background: '#E63946',
            color: 'white',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}>
            <strong>⚠️ Submission failed</strong>
            <p style={{ margin: '4px 0 0', opacity: 0.95 }}>
              Please check your connection and try again, or contact us directly at info@chesst.com
            </p>
          </div>
        </div>
      )}

      <div className="container page-header">
        <h1>Contact Us</h1>
        <p>Let's build something exceptional together.</p>
      </div>

      <div className="container contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              name="name"
              placeholder="Gloria Douglas" 
              required 
              disabled={isSubmitting}
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"
              placeholder="royalsterling84@company.com" 
              required 
              disabled={isSubmitting}
            />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea 
              name="message"
              rows="5" 
              placeholder="Tell us about your project..." 
              required
              disabled={isSubmitting}
            ></textarea>
          </div>
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={isSubmitting}
            style={{
              opacity: isSubmitting ? 0.85 : 1,
              cursor: isSubmitting ? 'wait' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            {isSubmitting ? (
              <>
                <span style={{
                  width: '16px',
                  height: '16px',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderTop: '2px solid white',
                  borderRadius: '50%',
                  animation: 'spin 0.8s linear infinite',
                  display: 'inline-block'
                }} />
                Sending...
              </>
            ) : 'Send Message'}
          </button>
        </form>

        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p>📧 info@chesst.com</p>
          <p>📞 +234 (813) 120-1757</p>
          <p>📍 Plot 122 T.O.S Douglas Crescent, Kaura District, Fct, Abuja.</p>
          <div className="social-links">
            <span>LinkedIn</span> | <span>Twitter</span> | <span>GitHub</span> | <span>facebook</span>
          </div>
        </div>
      </div>

      {/* ✅ Add this once to your global CSS or inside a <style> tag for the spinner */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

export default Contact;