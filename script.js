function updateClock() {
    const now = new Date();

    // format waktu
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12; // format 12 jam
    const formattedHours = String(hours).padStart(2, '0');

    // format tanggal (Bahasa Indonesia)
    const dateString = now.toLocaleDateString('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    // update DOM
    document.getElementById('time').textContent = `${formattedHours}:${minutes}`;
    document.getElementById('sec').textContent = seconds;
    document.getElementById('ampm').textContent = ampm;
    document.getElementById('date').textContent = dateString;
}

function addEffects() {
    const clock = document.querySelector('.clock');
    const time = document.getElementById('time');

    // Click animation
    time.addEventListener('click', () => {
        time.style.transform = 'scale(1.1)';
        time.style.color = '#ff4081';
        setTimeout(() => {
            time.style.transform = 'scale(1)';
            time.style.color = '#fff';
        }, 200);
    });

    // Mouse move effect
    clock.addEventListener('mousemove', (e) => {
        const rect = clock.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / 20;
        const y = (e.clientY - rect.top - rect.height / 2) / 20;
        clock.style.transform = `translate(-50%, -50%) rotateY(${x}deg) rotateX(${-y}deg)`;
    });

    clock.addEventListener('mouseleave', () => {
        clock.style.transform = 'translate(-50%, -50%)';
    });
}

document.addEventListener('DOMContentLoaded', () => {
    updateClock();
    addEffects();
    setInterval(updateClock, 1000);
});
