// Flow Animation
function animateFlow(flowId) {
    const flow = document.getElementById(flowId);
    if (!flow) return;

    const steps = flow.querySelectorAll('.step');
    steps.forEach(s => s.classList.remove('active', 'completed'));

    let i = 0;
    const interval = setInterval(() => {
        if (i > 0) steps[i-1].classList.remove('active');
        if (i > 0) steps[i-1].classList.add('completed');
        if (i < steps.length) {
            steps[i].classList.add('active');
            i++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                steps.forEach(s => s.classList.remove('completed'));
                steps[0].classList.add('active');
            }, 2000);
        }
    }, 800);
}

// Approve Simulator
function updateApprove() {
    const type = document.getElementById('approve-type').value;
    const riskLevel = document.getElementById('risk-level');

    if (type === 'unlimited') {
        riskLevel.textContent = '高危';
        riskLevel.className = 'high';
    } else {
        riskLevel.textContent = '低';
        riskLevel.className = 'low';
    }
}

// Session Key Simulator
function createSession() {
    const result = document.getElementById('session-result');
    result.classList.remove('hidden');
    result.style.animation = 'fadeIn 0.5s ease';
}

// Attack Card Toggle
function toggleAttack(element) {
    element.classList.toggle('expanded');
}

// Security Score
function updateScore() {
    const checkboxes = document.querySelectorAll('.checklist input[type="checkbox"]');
    const checked = Array.from(checkboxes).filter(cb => cb.checked).length;
    const total = checkboxes.length;
    const percentage = (checked / total) * 100;

    document.getElementById('score-fill').style.width = percentage + '%';
    document.getElementById('score-text').textContent = checked + '/' + total;
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Navbar Active State
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = link.getAttribute('href') === '#' + current ? '#60a5fa' : '#94a3b8';
    });
});

// Add fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Set first step active in all flows
    document.querySelectorAll('.flow-demo').forEach(flow => {
        const firstStep = flow.querySelector('.step');
        if (firstStep) firstStep.classList.add('active');
    });
});
