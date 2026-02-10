// Like functionality for posts
document.addEventListener('DOMContentLoaded', function() {
    // Like buttons
    const likeButtons = document.querySelectorAll('.post-actions button:first-child');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const postCard = this.closest('.post-card');
            const likesCount = postCard.querySelector('.post-stats span:first-child');
            
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                icon.style.color = '#e91e63';
                
                // Update likes count (simulated)
                let currentLikes = parseInt(likesCount.textContent.replace(/\D/g, ''));
                likesCount.innerHTML = `<i class="fas fa-heart"></i> ${(currentLikes + 1).toLocaleString()}`;
                
                // Button feedback
                this.style.backgroundColor = 'rgba(233, 30, 99, 0.1)';
                this.style.color = '#e91e63';
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                icon.style.color = '';
                
                // Update likes count (simulated)
                let currentLikes = parseInt(likesCount.textContent.replace(/\D/g, ''));
                likesCount.innerHTML = `<i class="fas fa-heart"></i> ${(currentLikes - 1).toLocaleString()}`;
                
                // Button feedback
                this.style.backgroundColor = '';
                this.style.color = '';
            }
        });
    });
    
    // Set reminder buttons
    const reminderButtons = document.querySelectorAll('.reminder-btn');
    
    reminderButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent === 'Set Reminder') {
                this.textContent = 'Reminder Set!';
                this.style.backgroundColor = '#4caf50';
                this.style.color = 'white';
                
                // Show notification
                showNotification('Reminder set successfully!');
            } else {
                this.textContent = 'Set Reminder';
                this.style.backgroundColor = '#f0f2f5';
                this.style.color = '';
                
                // Show notification
                showNotification('Reminder removed.');
            }
        });
    });
    
    // Join group buttons
    const joinButtons = document.querySelectorAll('.group button');
    
    joinButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent === 'Join') {
                this.textContent = 'Joined';
                this.style.backgroundColor = '#4caf50';
                
                // Show notification
                showNotification('You have joined the group!');
            } else {
                this.textContent = 'Join';
                this.style.backgroundColor = '#1a73e8';
                
                // Show notification
                showNotification('You have left the group.');
            }
        });
    });
    
    // Search functionality
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    searchButton.addEventListener('click', function() {
        if (searchInput.value.trim() !== '') {
            alert(`Searching for: "${searchInput.value}"`);
            // In a real app, this would trigger a search function
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter' && this.value.trim() !== '') {
            alert(`Searching for: "${this.value}"`);
            // In a real app, this would trigger a search function
        }
    });
    
    // Post button functionality
    const postButton = document.querySelector('.post-btn');
    const postInput = document.querySelector('.post-input input');
    
    postButton.addEventListener('click', function() {
        if (postInput.value.trim() !== '') {
            showNotification('Post published successfully!');
            postInput.value = '';
            
            // In a real app, this would send the post to the server
            // and add it to the feed
        } else {
            alert('Please write something to post.');
        }
    });
    
    // Notification function
    function showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #4caf50;
            color: white;
            padding: 15px 25px;
            border-radius: 5px;
            z-index: 10000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        `;
        
        // Add animation styles
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
    
    // Live match score simulation (for demo purposes)
    function simulateLiveScore() {
        const liveScoreElement = document.querySelector('.match-card.live .score div:first-child');
        if (liveScoreElement) {
            let score = "287/4";
            let balls = "45.2";
            
            // Simulate score change every 10 seconds
            setInterval(() => {
                let runs = Math.floor(Math.random() * 5) + 1;
                let currentRuns = parseInt(score.split('/')[0]);
                let currentWickets = parseInt(score.split('/')[1]);
                
                // Occasionally add a wicket
                if (Math.random() > 0.8 && currentWickets < 9) {
                    currentWickets += 1;
                } else {
                    currentRuns += runs;
                }
                
                // Update balls
                let over = parseFloat(balls);
                over += 0.1;
                if (over >= 50) over = 50;
                
                score = `${currentRuns}/${currentWickets}`;
                balls = over.toFixed(1);
                
                liveScoreElement.textContent = `${score} (${balls})`;
                
                // Update status
                const statusElement = document.querySelector('.match-card.live .match-status span:last-child');
                const runsNeeded = 334 - currentRuns;
                const ballsRemaining = Math.floor((50 - over) * 6);
                
                if (runsNeeded > 0 && ballsRemaining > 0) {
                    statusElement.textContent = `IND need ${runsNeeded} runs in ${ballsRemaining} balls`;
                } else if (runsNeeded <= 0) {
                    statusElement.textContent = `IND won by ${10 - currentWickets} wickets`;
                } else {
                    statusElement.textContent = `Match ended`;
                }
            }, 10000);
        }
    }
    
    // Initialize live score simulation
    simulateLiveScore();
});