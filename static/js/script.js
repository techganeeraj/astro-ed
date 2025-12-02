// Interactive functionality for the EduFuture Explorer

document.addEventListener('DOMContentLoaded', function() {
    // Handle "Others" dropdown selection for interests
    const areasDropdown = document.getElementById('areas_of_interest');
    const otherInterestGroup = document.getElementById('otherInterestGroup');
    
    if (areasDropdown && otherInterestGroup) {
        areasDropdown.addEventListener('change', function() {
            if (this.value === 'Others') {
                otherInterestGroup.style.display = 'block';
                otherInterestGroup.style.animation = 'fadeIn 0.3s ease-in-out';
            } else {
                otherInterestGroup.style.display = 'none';
                // Clear the text area when hiding
                const textArea = document.getElementById('other_interest');
                if (textArea) {
                    textArea.value = '';
                }
            }
        });
    }

    // Form validation
    const form = document.getElementById('explorerForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            const interestDropdown = document.getElementById('areas_of_interest');
            if (!interestDropdown.value) {
                e.preventDefault();
                alert('Please select your primary area of interest to continue your educational journey!');
                return false;
            }

            // Check if "Others" is selected but no custom interest is provided
            const othersSelected = interestDropdown.value === 'Others';
            const customInterest = document.getElementById('other_interest').value.trim();
            
            if (othersSelected && !customInterest) {
                e.preventDefault();
                alert('Please specify your interests in the text box.');
                document.getElementById('other_interest').focus();
                return false;
            }

            // Add loading state to submit button
            const submitBtn = document.querySelector('.submit-btn');
            if (submitBtn) {
                submitBtn.innerHTML = '<span>Launching...</span><i class="fas fa-spinner fa-spin"></i>';
                submitBtn.disabled = true;
            }
        });
    }

    // Add floating animation to form elements
    const formGroups = document.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
        group.style.opacity = '0';
        group.style.transform = 'translateY(30px)';
    });

    // Animate profile cards on result page
    const profileCard = document.querySelector('.profile-card');
    if (profileCard) {
        profileCard.style.animation = 'slideInUp 0.8s ease-out forwards';
    }

    // Interactive score bar animation
    const scoreFill = document.querySelector('.score-fill');
    if (scoreFill) {
        setTimeout(() => {
            scoreFill.style.width = scoreFill.getAttribute('style').match(/width:\s*(\d+)%/)[1] + '%';
        }, 500);
    }

    // Add hover effects for interest items
    const interestItems = document.querySelectorAll('.interest-item label');
    interestItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            if (!this.previousElementSibling.checked) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });

    // Particle animation for the header
    createParticles();
});

// CSS animations (added via JavaScript for dynamic behavior)
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    @keyframes slideInUp {
        from { opacity: 0; transform: translateY(50px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// Create floating particles for enhanced visual appeal
function createParticles() {
    const header = document.querySelector('.header');
    if (!header) return;

    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(0, 245, 255, 0.6);
            border-radius: 50%;
            pointer-events: none;
            animation: float ${3 + Math.random() * 4}s infinite ease-in-out;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        header.appendChild(particle);
    }

    // Add floating animation
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 1; }
            33% { transform: translateY(-20px) rotate(120deg); opacity: 0.8; }
            66% { transform: translateY(10px) rotate(240deg); opacity: 0.6; }
        }
    `;
    document.head.appendChild(floatStyle);
}

// Add smooth scrolling for better UX
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Add typing effect for the main title (if on homepage)
function typewriterEffect() {
    const title = document.querySelector('.main-title');
    if (!title || title.dataset.typed) return;
    
    title.dataset.typed = 'true';
    const text = title.textContent;
    title.textContent = '';
    
    let i = 0;
    const typeTimer = setInterval(() => {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typeTimer);
        }
    }, 100);
}

// Initialize typewriter effect after a delay
setTimeout(typewriterEffect, 1000);

// Astrology Report functionality
function generateAstrologyReport() {
    // Get user data from the page
    const userData = {
        name: document.querySelector('[data-name]')?.textContent || '',
        date_of_birth: document.querySelector('[data-dob]')?.textContent || '',
        birth_city: document.querySelector('[data-city]')?.textContent?.split(',')[0] || '',
        birth_country: document.querySelector('[data-city]')?.textContent?.split(',')[1]?.trim() || '',
        current_class: document.querySelector('[data-class]')?.textContent || '',
        last_year_score: document.querySelector('[data-score]')?.textContent?.replace('%', '') || '',
        areas_of_interest: document.querySelector('[data-interest]')?.textContent || '',
        other_interest: document.querySelector('[data-other]')?.textContent || ''
    };

    // Show modal and loading spinner
    document.getElementById('astrologyModal').style.display = 'block';
    document.getElementById('loadingSpinner').style.display = 'block';
    document.getElementById('reportContent').style.display = 'none';

    // Make API call to generate report
    fetch('/astrology-report', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('loadingSpinner').style.display = 'none';
        
        if (data.success) {
            document.getElementById('reportText').innerHTML = formatReport(data.report);
            document.getElementById('reportContent').style.display = 'block';
        } else {
            document.getElementById('reportText').innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle"></i>
                    <h3>Unable to Generate Report</h3>
                    <p>We're having trouble accessing the astrological insights at the moment. Please try again later.</p>
                    <p class="error-details">Error: ${data.error}</p>
                </div>
            `;
            document.getElementById('reportContent').style.display = 'block';
        }
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('loadingSpinner').style.display = 'none';
        document.getElementById('reportText').innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Connection Error</h3>
                <p>Please check your internet connection and try again.</p>
            </div>
        `;
        document.getElementById('reportContent').style.display = 'block';
    });
}

function formatReport(reportText) {
    // Split the text into sections
    let sections = reportText.split(/\n\s*\n/);
    let formattedHtml = '<div class="formatted-report">';
    
    sections.forEach(section => {
        if (!section.trim()) return;
        
        // Main headings (numbered sections like "1. **Astrological Profile**")
        if (section.match(/^\d+\.\s*\*\*(.*?)\*\*/)) {
            const match = section.match(/^\d+\.\s*\*\*(.*?)\*\*:?\s*([\s\S]*)/);
            if (match) {
                const number = section.match(/^(\d+)\./)[1];
                const title = match[1];
                const content = match[2];
                
                // Determine if this is favorable or cautionary content
                const isCautionary = title.toLowerCase().includes('caution') || 
                                   title.toLowerCase().includes('challenge') || 
                                   title.toLowerCase().includes('avoid');
                
                const sectionClass = isCautionary ? 'caution-section' : 'favorable-section';
                const iconClass = isCautionary ? 'fas fa-exclamation-triangle' : 'fas fa-star';
                
                formattedHtml += `
                    <div class="report-section ${sectionClass}">
                        <h2 class="section-header">
                            <span class="section-number">${number}</span>
                            <i class="${iconClass}"></i>
                            ${title}
                        </h2>
                        <div class="section-content">
                            ${formatSectionContent(content)}
                        </div>
                    </div>
                `;
            }
        }
        // Sub-headings (### or **heading**)
        else if (section.match(/^###\s+(.+)/) || section.match(/^\*\*(.*?)\*\*:?\s*$/)) {
            const match = section.match(/^###\s+(.+)/) || section.match(/^\*\*(.*?)\*\*:?\s*$/);
            if (match) {
                formattedHtml += `
                    <h3 class="sub-header">
                        <i class="fas fa-chevron-right"></i>
                        ${match[1]}
                    </h3>
                `;
            }
        }
        // Regular content with bullet points and emphasis
        else {
            formattedHtml += `<div class="content-block">${formatSectionContent(section)}</div>`;
        }
    });
    
    formattedHtml += '</div>';
    return formattedHtml;
}

function formatSectionContent(content) {
    if (!content) return '';
    
    return content
        // Bold text
        .replace(/\*\*(.*?)\*\*/g, '<strong class="highlight">$1</strong>')
        // Italic text
        .replace(/\*(.*?)\*/g, '<em class="emphasis">$1</em>')
        // Numbered lists
        .replace(/^(\d+)\.\s+(.+)$/gm, '<div class="numbered-item"><span class="number">$1</span><span class="content">$2</span></div>')
        // Bullet points
        .replace(/^[-•]\s+(.+)$/gm, '<div class="bullet-item"><i class="fas fa-circle bullet-icon"></i><span class="content">$1</span></div>')
        // Line breaks
        .replace(/\n/g, '<br>');
}

function closeModal() {
    document.getElementById('astrologyModal').style.display = 'none';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('astrologyModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
} 