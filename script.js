/* ── DEMO TAB SWITCHING ── */
document.querySelectorAll('.demo-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;

    document.querySelectorAll('.demo-tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.demo-panel').forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    document.getElementById(`panel-${target}`).classList.add('active');
  });
});

/* ── MOCK CHATBOT DEMO ── */
const botResponses = {
  'Tell me about AI Receptionists': "Great question! Our AI Receptionist answers every call 24/7 — no voicemail, no missed leads. It greets callers in your brand's voice, answers FAQs, books appointments, and sends you a summary after each call. Want to learn more?",
  "What's the pricing?": "We have flexible plans starting at just a few hundred dollars a month — far less than hiring a full-time receptionist. The best part? We offer a free demo so you can see ROI before spending a dime. Want to book yours?",
  'I want to get started': "Awesome! The next step is a free 15-minute demo call where we'll show you the AI live and talk about your specific business needs. No commitment required. Scroll down to fill out the form — we'll be in touch within 24 hours! 🚀"
};

function mockReply(btn) {
  const question = btn.textContent;
  const area = document.getElementById('mock-chat-area');

  // Hide options
  btn.parentElement.style.display = 'none';

  // Show user message
  const userMsg = document.createElement('div');
  userMsg.className = 'mock-msg user';
  userMsg.textContent = question;
  area.appendChild(userMsg);

  // Show bot response with delay
  setTimeout(() => {
    const botMsg = document.createElement('div');
    botMsg.className = 'mock-msg bot-response';
    botMsg.textContent = botResponses[question] || "Thanks for your message! We'll get back to you shortly.";
    area.appendChild(botMsg);

    // Re-show options after a moment
    setTimeout(() => {
      btn.parentElement.style.display = 'flex';
    }, 2000);
  }, 800);
}

/* ── CALL DEMO ── */
let callActive = false;
let callInterval = null;

const transcript = [
  { delay: 0, type: 'system', text: '📞 Call connected...' },
  { delay: 800, type: 'ai', text: 'AI: "Thank you for calling Second Chance Solutions! This is your AI assistant. How can I help you today?"' },
  { delay: 3500, type: 'system', text: '🎙️ Caller: "Hi, I\'d like to know more about your services."' },
  { delay: 5000, type: 'ai', text: 'AI: "Absolutely! We offer three main services: AI Receptionists, AI Chatbots, and Automatic Text Backs. Which one interests you most, or would you like a quick overview of all three?"' },
  { delay: 9000, type: 'system', text: '🎙️ Caller: "Can you tell me about pricing?"' },
  { delay: 10500, type: 'ai', text: 'AI: "Of course! Our plans are very affordable compared to hiring staff. I can have one of our consultants call you back with exact pricing — can I get your name and best contact number?"' },
  { delay: 14500, type: 'system', text: '✅ Lead captured. Summary sent to business owner.' },
];

function simulateCall() {
  const btn = document.getElementById('call-btn');
  const status = document.getElementById('call-status');
  const transcriptArea = document.getElementById('call-transcript');

  if (callActive) {
    // End call
    callActive = false;
    btn.classList.remove('active');
    btn.innerHTML = '<span class="call-icon">📞</span>';
    status.textContent = 'Tap to connect';
    if (callInterval) clearTimeout(callInterval);
    return;
  }

  // Start call
  callActive = true;
  btn.classList.add('active');
  btn.innerHTML = '🔴';
  status.textContent = 'Connected...';
  transcriptArea.innerHTML = '';

  transcript.forEach(({ delay, type, text }) => {
    callInterval = setTimeout(() => {
      if (!callActive) return;
      const line = document.createElement('div');
      line.className = `transcript-line ${type}`;
      line.textContent = text;
      transcriptArea.appendChild(line);
      transcriptArea.scrollTop = transcriptArea.scrollHeight;

      if (type === 'system' && text.includes('Summary sent')) {
        setTimeout(() => {
          status.textContent = 'Call ended';
          btn.classList.remove('active');
          btn.innerHTML = '<span class="call-icon">📞</span>';
          callActive = false;
        }, 1000);
      }
    }, delay);
  });
}

/* ── SMS DEMO ── */
let textDemoFired = false;

function triggerTextDemo() {
  if (textDemoFired) {
    // Reset
    textDemoFired = false;
    document.getElementById('sms-1').classList.remove('demo-visible');
    document.getElementById('sms-1').classList.add('demo-hidden');
    document.getElementById('sms-1').style.display = 'none';
    document.getElementById('sms-2').classList.remove('demo-visible');
    document.getElementById('sms-2').classList.add('demo-hidden');
    document.getElementById('sms-2').style.display = 'none';
    document.querySelector('.sms-trigger-btn').textContent = '📵 Simulate Missed Call';
    return;
  }

  textDemoFired = true;
  document.querySelector('.sms-trigger-btn').textContent = '🔄 Reset Demo';

  setTimeout(() => {
    const sms1 = document.getElementById('sms-1');
    sms1.style.display = 'block';
    sms1.classList.remove('demo-hidden');
    sms1.classList.add('demo-visible');
  }, 1200);

  setTimeout(() => {
    const sms2 = document.getElementById('sms-2');
    sms2.style.display = 'block';
    sms2.classList.remove('demo-hidden');
    sms2.classList.add('demo-visible');
  }, 2800);
}

/* ── CONTACT FORM ── */
function handleFormSubmit(e) {
  e.preventDefault();
  const form = document.getElementById('contact-form');
  const success = document.getElementById('form-success');

  form.style.display = 'none';
  success.classList.remove('hidden');
}

/* ── SCROLL ANIMATIONS ── */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

// Add fade-in to major sections
document.addEventListener('DOMContentLoaded', () => {
  const fadeTargets = document.querySelectorAll(
    '.service-card, .step, .result-card, .industry-pill, .problem-visual, .problem-text'
  );

  fadeTargets.forEach((el, i) => {
    el.classList.add('fade-in');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    observer.observe(el);
  });
});

/* ── MOBILE NAV ── */
const hamburger = document.getElementById('hamburger');
hamburger.addEventListener('click', () => {
  const navLinks = document.querySelector('.nav-links');
  const isOpen = navLinks.style.display === 'flex';

  if (isOpen) {
    navLinks.style.display = 'none';
  } else {
    navLinks.style.cssText = `
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 70px;
      left: 0;
      right: 0;
      background: rgba(10,10,15,0.98);
      backdrop-filter: blur(20px);
      padding: 24px;
      gap: 20px;
      border-bottom: 1px solid rgba(255,255,255,0.08);
      z-index: 99;
    `;
  }
});

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').style.display = 'none';
  });
});

/* ── NAV SCROLL EFFECT ── */
window.addEventListener('scroll', () => {
  const header = document.querySelector('.nav-header');
  if (window.scrollY > 50) {
    header.style.background = 'rgba(10,10,15,0.95)';
  } else {
    header.style.background = 'rgba(10,10,15,0.8)';
  }
});

/* ── SMOOTH SCROLL FOR ANCHOR LINKS ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // nav height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
