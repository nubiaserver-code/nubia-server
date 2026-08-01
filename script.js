/* script.js */
document.addEventListener("DOMContentLoaded", () => {
    
    // --- Loader ---
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => loader.style.display = 'none', 500);
    }, 1500); // Simulated loading time

    // --- Sticky Navbar & Scroll to Top ---
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scroll-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            scrollTopBtn.classList.add('show');
        } else {
            navbar.classList.remove('scrolled');
            scrollTopBtn.classList.remove('show');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // --- Scroll Reveal Animations ---
    const hiddenElements = document.querySelectorAll('.hidden');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Trigger only once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    hiddenElements.forEach((el) => observer.observe(el));

    // --- Accordion Logic ---
    const accordions = document.querySelectorAll('.accordion-btn');
    
    accordions.forEach(btn => {
        btn.addEventListener('click', function() {
            this.classList.toggle('active');
            const content = this.nextElementSibling;
            if (content.style.maxHeight) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    // --- Server Status Fetching ---
    async function fetchServerStatus() {
        const ip = "nubia.biz.id";
        const port = "19193";
        const apiUrl = `https://api.mcstatus.io/v2/status/bedrock/${ip}:${port}`;
        
        const statusBadge = document.getElementById('api-status');
        const playersText = document.getElementById('api-players');
        const versionText = document.getElementById('api-version');
        const pingText = document.getElementById('api-ping');

        try {
            const response = await fetch(apiUrl);
            const data = await response.json();

            if (data.online) {
                statusBadge.textContent = 'ONLINE';
                statusBadge.className = 'badge online';
                playersText.textContent = `${data.players.online} / ${data.players.max}`;
                versionText.textContent = data.version.name;
                // Bedrock api may or may not return latency accurately, format if available
                pingText.textContent = data.motd.raw.length > 0 ? "Good" : "Stable"; 
            } else {
                setOfflineStatus(statusBadge, playersText, versionText, pingText);
            }
        } catch (error) {
            console.error("Error fetching server status:", error);
            setOfflineStatus(statusBadge, playersText, versionText, pingText);
        }
    }

    function setOfflineStatus(badge, players, version, ping) {
        badge.textContent = 'OFFLINE';
        badge.className = 'badge offline';
        players.textContent = '0 / 0';
        version.textContent = 'Unknown';
        ping.textContent = 'Timeout';
    }

    // Call fetch status on load
    fetchServerStatus();
    // Refresh status every 60 seconds
    setInterval(fetchServerStatus, 60000);

});

// --- Copy IP Functionality ---
function copyIP() {
    const ip = "nubia.biz.id";
    const port = "19193";
    const fullAddress = `${ip}:${port}`; // Typically Bedrock players need the port separated, but we copy both for clarity

    navigator.clipboard.writeText(ip).then(() => {
        showToast();
    }).catch(err => {
        console.error('Failed to copy: ', err);
        // Fallback for older browsers
        const tempInput = document.createElement("input");
        tempInput.value = ip;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
        showToast();
    });
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
