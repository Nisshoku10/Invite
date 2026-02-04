document.addEventListener('DOMContentLoaded', function() {
    const progressBar = document.getElementById('progress-bar');
    const loadingText = document.querySelector('.loading-text');
    const loadingSubtext = document.querySelector('.loading-subtext');
    
    // Array of loading messages for variety
    const loadingMessages = [
        "I prepared something special for you...",
        "Do you have an idea what it is? 🤔",
        "It's taking a little longer than expected...",
        "Still getting everything perfect for you...",
        "Just a few more moments...",
        "Almost ready... I promise it's worth the wait!",
        "Final touches... almost there!",
        "This is taking longer than I thought...",
        "Hang in there just a little longer...",
        "Really close now... just a bit more!"
    ];
    
    // Set total loading time to 15 seconds (15000ms)
    const totalLoadingTime = 15000;
    const startTime = Date.now();
    let messageIndex = 0;
    let progress = 0;
    
    // Function to update loading bar
    function updateProgress() {
        const currentTime = Date.now();
        const elapsedTime = currentTime - startTime;
        
        // Calculate progress percentage (0 to 100)
        progress = Math.min((elapsedTime / totalLoadingTime) * 100, 100);
        
        // Update progress bar width
        progressBar.style.width = progress + '%';
        
        // Change messages at specific intervals (every 10% progress)
        if (progress >= 10 && messageIndex === 0) {
            loadingText.textContent = loadingMessages[1];
            messageIndex = 1;
        } else if (progress >= 20 && messageIndex === 1) {
            loadingText.textContent = loadingMessages[2];
            messageIndex = 2;
        } else if (progress >= 30 && messageIndex === 2) {
            loadingText.textContent = loadingMessages[3];
            messageIndex = 3;
        } else if (progress >= 40 && messageIndex === 3) {
            loadingText.textContent = loadingMessages[4];
            messageIndex = 4;
        } else if (progress >= 50 && messageIndex === 4) {
            loadingText.textContent = loadingMessages[5];
            messageIndex = 5;
        } else if (progress >= 60 && messageIndex === 5) {
            loadingText.textContent = loadingMessages[6];
            messageIndex = 6;
        } else if (progress >= 70 && messageIndex === 6) {
            loadingText.textContent = loadingMessages[7];
            messageIndex = 7;
        } else if (progress >= 80 && messageIndex === 7) {
            loadingText.textContent = loadingMessages[8];
            messageIndex = 8;
        } else if (progress >= 90 && messageIndex === 8) {
            loadingText.textContent = loadingMessages[9];
            messageIndex = 9;
        }
        
        // Change subtext at certain intervals
        if (progress < 30) {
            loadingSubtext.textContent = "Getting started... 💕";
        } else if (progress < 60) {
            loadingSubtext.textContent = "Halfway there! 💖";
        } else if (progress < 90) {
            loadingSubtext.textContent = "Almost finished! 💗";
        } else {
            loadingSubtext.textContent = "Finalizing... 💓";
        }
        
        // If loading is not complete, schedule next update
        if (progress < 100) {
            // Calculate time until next update
            const timeRemaining = totalLoadingTime - elapsedTime;
            // More frequent updates for smoother animation
            const nextUpdateDelay = Math.min(100, timeRemaining / 30);
            
            setTimeout(updateProgress, nextUpdateDelay);
        } else {
            // When loading is complete (after exactly 15 seconds)
            onLoadingComplete();
        }
    }
    
    // Function to handle completion
    function onLoadingComplete() {
        loadingText.textContent = "Ready!";
        loadingSubtext.textContent = "Finally! Here we go! 💝";
        
        // Add completion animation
        progressBar.style.transition = 'all 0.8s ease';
        progressBar.style.width = '100%';
        progressBar.style.backgroundColor = '#4CAF50';
        progressBar.style.boxShadow = '0 0 15px rgba(76, 175, 80, 0.5)';
        
        // Add a special bounce effect to the hearts
        const hearts = document.querySelectorAll('.heart');
        hearts.forEach((heart, index) => {
            heart.style.animation = `heartbeat 0.6s ease ${index + 1}`;
            // Add a slight delay between each heart animation
            setTimeout(() => {
                heart.style.animation = 'heartbeat 0.6s ease 3';
            }, index * 200);
        });
        
        // Add confetti effect (simple version)
        createConfetti();
        
        // Redirect to main page after a short delay
        setTimeout(() => {
            // Add fade out effect
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 1s ease';
            
            setTimeout(() => {
                window.location.href = "main.html";
            }, 1000);
        }, 2500); // Wait 2.5 seconds before redirecting
    }
    
    // Simple confetti effect
    function createConfetti() {
        const colors = ['#ff4081', '#ff79b0', '#ffb6c1', '#d5438c', '#8E518D'];
        const confettiContainer = document.querySelector('.loading-content');
        
        for (let i = 0; i < 30; i++) {
            const confetti = document.createElement('div');
            confetti.innerHTML = '❤️';
            confetti.style.position = 'absolute';
            confetti.style.fontSize = Math.random() * 20 + 15 + 'px';
            confetti.style.color = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-50px';
            confetti.style.opacity = '0.8';
            confetti.style.zIndex = '9999';
            confetti.style.pointerEvents = 'none';
            
            confettiContainer.appendChild(confetti);
            
            // Animate confetti falling
            const duration = Math.random() * 2 + 2;
            const delay = Math.random() * 1;
            
            confetti.animate([
                { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
                { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
            ], {
                duration: duration * 1000,
                delay: delay * 1000,
                easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
            });
            
            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    confetti.parentNode.removeChild(confetti);
                }
            }, (duration + delay) * 1000);
        }
    }
    
    // Start the loading process after a short delay
    setTimeout(updateProgress, 300);
    
    // Optional: Add a safety timeout to ensure completion
    setTimeout(() => {
        if (progress < 100) {
            progress = 100;
            onLoadingComplete();
        }
    }, totalLoadingTime + 3000); // 3 seconds extra as safety margin
});