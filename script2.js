document.addEventListener('DOMContentLoaded', function() {
    const progressBar = document.getElementById('progress-bar');
    const loadingText = document.querySelector('.loading-text');
    const loadingSubtext = document.querySelector('.loading-subtext');
    
    // Array of loading messages for variety
    const loadingMessages = [
        "Loading something special...",
        "Preparing a sweet surprise...",
        "Getting the Valentine ready...",
        "Almost there...",
        "Just a few more seconds..."
    ];
    
    // Set total loading time to 7 seconds (7000ms)
    const totalLoadingTime = 7000;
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
        
        // Change messages at specific intervals (20%, 40%, 60%, 80%)
        if (progress >= 20 && messageIndex === 0) {
            loadingText.textContent = loadingMessages[1];
            messageIndex = 1;
        } else if (progress >= 40 && messageIndex === 1) {
            loadingText.textContent = loadingMessages[2];
            messageIndex = 2;
        } else if (progress >= 60 && messageIndex === 2) {
            loadingText.textContent = loadingMessages[3];
            messageIndex = 3;
        } else if (progress >= 80 && messageIndex === 3) {
            loadingText.textContent = loadingMessages[4];
            messageIndex = 4;
        }
        
        // If loading is not complete, schedule next update
        if (progress < 100) {
            // Calculate time until next update (more frequent updates for smoother animation)
            const timeRemaining = totalLoadingTime - elapsedTime;
            const nextUpdateDelay = Math.min(50, timeRemaining / 20); // Update frequently for smoothness
            
            setTimeout(updateProgress, nextUpdateDelay);
        } else {
            // When loading is complete (after exactly 7 seconds)
            onLoadingComplete();
        }
    }
    
    // Function to handle completion
    function onLoadingComplete() {
        loadingText.textContent = "Ready!";
        loadingSubtext.textContent = "Here we go! 💝";
        
        // Add completion animation
        progressBar.style.transition = 'all 0.5s ease';
        progressBar.style.width = '100%';
        progressBar.style.backgroundColor = '#4CAF50'; // Change to green when complete
        
        // Add a little bounce effect to the hearts
        const hearts = document.querySelectorAll('.heart');
        hearts.forEach(heart => {
            heart.style.animation = 'heartbeat 0.5s ease 3';
        });
        
        // Redirect to main page after a short delay
        setTimeout(() => {
            // Add fade out effect
            document.body.style.opacity = '0';
            document.body.style.transition = 'opacity 0.8s ease';
            
            setTimeout(() => {
                // Replace 'index.html' with your main page filename
                window.location.href = "invitation.html";
            }, 800);
        }, 1500); // Wait 1.5 seconds before redirecting
    }
    
    // Start the loading process after a very short delay
    setTimeout(updateProgress, 100);
    
    // Optional: Add a safety timeout to ensure completion
    setTimeout(() => {
        if (progress < 100) {
            progress = 100;
            onLoadingComplete();
        }
    }, totalLoadingTime + 2000); // 2 seconds extra as safety margin
});

