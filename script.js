document.addEventListener('DOMContentLoaded', function() {
    var navbar = document.querySelector('.navbar');
    var hamburger = document.querySelector('.hamburger');
    var navLinks = document.querySelector('.nav-links');
    var contactForm = document.getElementById('contactForm');
    var charCountEl = document.getElementById('charCount');
    var messageTextarea = document.getElementById('message');
    var toastContainer = document.getElementById('toastContainer');
    var previewModal = document.getElementById('previewModal');
    var successPanel = document.getElementById('successPanel');

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        var navLinksArray = document.querySelectorAll('.nav-links a');
        navLinksArray.forEach(function(link) {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // Smooth scroll
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                var offset = navbar.offsetHeight;
                var targetPosition = target.offsetTop - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer
    var observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    var observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    var animateElements = document.querySelectorAll('.project-card, .skill-box, .about-content, .contact-wrapper, .visionary-card');
    animateElements.forEach(function(el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    var style = document.createElement('style');
    style.textContent = '.animate { opacity: 1 !important; transform: translateY(0) !important; }';
    document.head.appendChild(style);

    // Character counter
    if (messageTextarea && charCountEl) {
        messageTextarea.addEventListener('input', function() {
            charCountEl.textContent = this.value.length;
        });
    }

    // Toast function
    function showToast(type, title, message) {
        var icons = {
            success: 'fa-check',
            error: 'fa-times',
            info: 'fa-info'
        };
        
        var toast = document.createElement('div');
        toast.className = 'toast ' + type;
        toast.innerHTML = '<div class="toast-icon"><i class="fas ' + icons[type] + '"></i></div><div class="toast-content"><h4>' + title + '</h4><p>' + message + '</p></div><button class="toast-close"><i class="fas fa-times"></i></button><div class="toast-progress"></div>';
        
        toast.querySelector('.toast-close').addEventListener('click', function() {
            toast.remove();
        });
        
        toastContainer.appendChild(toast);
        
        setTimeout(function() {
            toast.style.animation = 'slideOut 0.4s ease forwards';
            setTimeout(function() { toast.remove(); }, 400);
        }, 4000);
    }

    // Form validation
    function validateForm() {
        var isValid = true;
        var name = document.getElementById('name');
        var email = document.getElementById('email');
        var subject = document.getElementById('subject');
        var message = document.getElementById('message');
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        var fields = [name, email, subject, message];
        fields.forEach(function(field) {
            field.closest('.form-group').classList.remove('error', 'success');
        });

        if (!name.value.trim()) {
            name.closest('.form-group').classList.add('error');
            isValid = false;
        } else {
            name.closest('.form-group').classList.add('success');
        }

        if (!emailRegex.test(email.value)) {
            email.closest('.form-group').classList.add('error');
            isValid = false;
        } else {
            email.closest('.form-group').classList.add('success');
        }

        if (!subject.value.trim()) {
            subject.closest('.form-group').classList.add('error');
            isValid = false;
        } else {
            subject.closest('.form-group').classList.add('success');
        }

        if (!message.value.trim()) {
            message.closest('.form-group').classList.add('error');
            isValid = false;
        } else {
            message.closest('.form-group').classList.add('success');
        }

        return isValid;
    }

    function generateRefId() {
        return 'MSG-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 7).toUpperCase();
    }

    function formatTime(date) {
        return date.toLocaleString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    }

    function showPreview() {
        document.getElementById('previewName').textContent = document.getElementById('name').value;
        document.getElementById('previewEmail').textContent = document.getElementById('email').value;
        document.getElementById('previewSubject').textContent = document.getElementById('subject').value;
        document.getElementById('previewMessage').textContent = document.getElementById('message').value;
        previewModal.classList.add('show');
    }

    function hidePreview() {
        previewModal.classList.remove('show');
    }

    function showSuccess() {
        document.getElementById('msgRefId').textContent = generateRefId();
        document.getElementById('msgTime').textContent = formatTime(new Date());
        successPanel.classList.add('show');
    }

    function hideSuccess() {
        successPanel.classList.remove('show');
    }

    // Preview buttons
    var previewBtns = document.querySelectorAll('.btn-preview');
    previewBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            if (validateForm()) {
                showPreview();
            } else {
                showToast('error', 'Validation Error', 'Please fill all fields correctly.');
            }
        });
    });

    // Preview close buttons
    var previewCloseBtns = document.querySelectorAll('.preview-close');
    previewCloseBtns.forEach(function(btn) {
        btn.addEventListener('click', hidePreview);
    });

    // Confirm send button
    var confirmSendBtn = document.getElementById('confirmSend');
    if (confirmSendBtn) {
        confirmSendBtn.addEventListener('click', function() {
            hidePreview();
            var submitBtn = contactForm.querySelector('.btn-submit');
            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
            }
            
            showToast('info', 'Opening Email Client', 'Please send from your email app...');
            
            var name = document.getElementById('name').value;
            var email = document.getElementById('email').value;
            var subject = document.getElementById('subject').value;
            var message = document.getElementById('message').value;
            
            var mailtoLink = 'mailto:saravanasara0333@gmail.com' +
                '?subject=' + encodeURIComponent(subject + ' (from ' + name + ')') +
                '&body=' + encodeURIComponent('From: ' + name + '\nEmail: ' + email + '\n\n' + message);
            
            window.location.href = mailtoLink;
            
            setTimeout(function() {
                showSuccess();
                contactForm.reset();
                if (charCountEl) charCountEl.textContent = '0';
                document.querySelectorAll('.form-group').forEach(function(g) { 
                    g.classList.remove('success', 'error'); 
                });
                showToast('success', 'Email Client Opened!', 'Send the email from your app');
                if (submitBtn) {
                    submitBtn.classList.remove('loading');
                    submitBtn.disabled = false;
                }
            }, 1000);
        });
    }

    var sendAnotherBtn = document.getElementById('sendAnother');
    if (sendAnotherBtn) {
        sendAnotherBtn.addEventListener('click', function() {
            hideSuccess();
            showToast('info', 'Ready', 'You can now send another message.');
        });
    }

    var closeSuccessBtn = document.getElementById('closeSuccess');
    if (closeSuccessBtn) {
        closeSuccessBtn.addEventListener('click', hideSuccess);
    }

    // Form submit
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            if (validateForm()) {
                showPreview();
            } else {
                showToast('error', 'Validation Error', 'Please fill all fields correctly.');
            }
        });

        var formInputs = contactForm.querySelectorAll('input, textarea');
        formInputs.forEach(function(field) {
            field.addEventListener('blur', function() {
                var group = this.closest('.form-group');
                if (this.value.trim()) {
                    group.classList.add('success');
                    group.classList.remove('error');
                }
            });
        });
    }

    var year = new Date().getFullYear();
    var footerText = document.querySelector('.footer p');
    if (footerText) {
        footerText.innerHTML = '&copy; ' + year + ' Saravanan P. All Rights Reserved.';
    }

    var projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            card.style.zIndex = '10';
        });
        card.addEventListener('mouseleave', function() {
            card.style.zIndex = '1';
        });
    });

    var contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            card.style.transform = 'translateY(-8px)';
        });
        card.addEventListener('mouseleave', function() {
            card.style.transform = 'translateY(0)';
        });
    });
});
