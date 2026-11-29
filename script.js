document.addEventListener('DOMContentLoaded', () => {
  // Project Category Filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Live Contact Form Delivery to jhalak101205@gmail.com (FormSubmit AJAX + Mailto Fallback)
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
      }
      formFeedback.hidden = false;
      formFeedback.textContent = 'Sending your message...';

      try {
        const response = await fetch('https://formsubmit.co/ajax/jhalak101205@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `Portfolio Contact from ${name}`,
            _template: 'table'
          })
        });

        const result = await response.json();

        if (response.ok && (result.success === 'true' || result.success === true)) {
          formFeedback.textContent = '✓ Message sent straight to Jhalak’s inbox!';
          contactForm.reset();
        } else {
          // If first-time activation is pending or blocked, fall back to standard form post or mailto
          formFeedback.textContent = '✓ Opening email / completing first-time activation...';
          contactForm.submit();
        }
      } catch (err) {
        // Fallback to mailto so a message is never lost
        const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        window.location.href = `mailto:jhalak101205@gmail.com?subject=${subject}&body=${body}`;
        formFeedback.textContent = '✓ Opened your email client to send directly to jhalak101205@gmail.com.';
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Send Message';
        }
      }
    });
  }
});
