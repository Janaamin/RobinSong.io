/**
 * =====================================================
 * CONFETTI CELEBRATION EFFECT
 * Premium visual feedback for challenge completion
 * =====================================================
 */

class ConfettiCelebration {
    constructor() {
        this.colors = ['#2C5530', '#3d7545', '#FFB347', '#4CAF50', '#66BB6A', '#FFA726'];
    }
    
    /**
     * Launch confetti celebration
     * @param {number} duration - Duration in milliseconds
     * @param {number} density - Number of confetti pieces per burst
     */
    launch(duration = 3000, density = 50) {
        const endTime = Date.now() + duration;
        
        const burst = () => {
            if (Date.now() > endTime) return;
            
            // Create confetti burst
            for (let i = 0; i < density / 10; i++) {
                this.createConfettiPiece();
            }
            
            // Continue bursting
            setTimeout(burst, 100);
        };
        
        burst();
    }
    
    /**
     * Create a single confetti piece
     */
    createConfettiPiece() {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        
        // Random starting position
        const startX = Math.random() * window.innerWidth;
        confetti.style.left = startX + 'px';
        
        // Random color
        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
        confetti.style.background = color;
        
        // Random size
        const size = Math.random() * 8 + 6;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        // Random shape
        if (Math.random() > 0.5) {
            confetti.style.borderRadius = '50%';
        }
        
        // Random animation duration
        const duration = Math.random() * 2 + 2;
        confetti.style.animationDuration = duration + 's';
        
        // Random horizontal drift
        const drift = (Math.random() - 0.5) * 200;
        confetti.style.setProperty('--drift', drift + 'px');
        
        document.body.appendChild(confetti);
        
        // Remove after animation
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
    
    /**
     * Create a celebration burst (single burst)
     */
    burst() {
        for (let i = 0; i < 30; i++) {
            this.createConfettiPiece();
        }
    }
}

// Add CSS for confetti animation
const style = document.createElement('style');
style.textContent = `
    @keyframes confetti-fall {
        to {
            transform: translateY(100vh) translateX(var(--drift, 0)) rotate(720deg);
            opacity: 0;
        }
    }
    
    .confetti-piece {
        position: fixed;
        width: 10px;
        height: 10px;
        background: #FFB347;
        top: -20px;
        z-index: 10000;
        animation: confetti-fall 3s linear forwards;
        pointer-events: none;
    }
`;
document.head.appendChild(style);

// Export for use in other scripts
window.ConfettiCelebration = ConfettiCelebration;

