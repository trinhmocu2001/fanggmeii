// --- HỎI BẬT NHẠC VÀ ĐẾM NGƯỢC ---
const btnYes = document.getElementById('btn-yes');
const btnNo = document.getElementById('btn-no');
const musicPrompt = document.getElementById('music-prompt');
const countdownEl = document.getElementById('countdown');
const startScreen = document.getElementById('start-screen');
const song = document.querySelector('.song');

// Xử lý khi nhấn nút chọn
function startSequence(playMusic) {
    musicPrompt.style.display = 'none'; // Ẩn bảng hỏi ngay lập tức
    countdownEl.style.display = 'block'; // Hiện số đếm ngược 5 giây
    
    if (playMusic) {
        song.play();
    }
    
    let count = 5;
    const interval = setInterval(() => {
        count--;
        countdownEl.innerText = `00:00:0${count}`;
        if(count <= 0) {
            clearInterval(interval);
            startScreen.style.opacity = '0'; // Hiệu ứng mờ dần
            setTimeout(() => {
                startScreen.style.display = 'none';
                animationTimeline(); // Chạy timeline của thiệp
            }, 500);
        }
    }, 1000);
}

btnYes.addEventListener('click', () => startSequence(true));
btnNo.addEventListener('click', () => startSequence(false));

// --- TRÁI TIM BAY NỀN ---
function createHearts() {
    const container = document.getElementById('hearts-container');
    const heartsArr = ['❤️', '💖', '🌸', '✨'];
    setInterval(() => {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerText = heartsArr[Math.floor(Math.random() * heartsArr.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 3 + 5 + 's';
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 8000);
    }, 1000);
}
createHearts();

// --- SLIDESHOW ẢNH ---
function startSlideshow() {
    const images = document.querySelectorAll('.profile-picture');
    if(images.length <= 1) return;
    let current = 0;
    setInterval(() => {
        images[current].classList.remove('active');
        current = (current + 1) % images.length;
        images[current].classList.add('active');
    }, 2500);
}

// --- TIMELINE GSAP GỐC ---
const animationTimeline = () => {
    const textBoxChars = document.querySelector(".hbd-chatbox");
    const hbd = document.querySelector(".wish-hbd");

    textBoxChars.innerHTML = `<span>${textBoxChars.innerHTML.split("").join("</span><span>")}</span>`;
    hbd.innerHTML = `<span>${hbd.innerHTML.split("").join("</span><span>")}</span>`;

    const ideaTextTrans = { opacity: 0, y: -20, rotationX: 5, skewX: "15deg" };
    const ideaTextTransLeave = { opacity: 0, y: 20, rotationY: 5, skewX: "-15deg" };

    const tl = gsap.timeline();

    tl.to(".container", { duration: 0.6, visibility: "visible" })
      .from(".one", { duration: 0.7, opacity: 0, y: 10 })
      .from(".two", { duration: 0.4, opacity: 0, y: 10 })
      .to(".one", { duration: 0.7, opacity: 0, y: 10 }, "+=3.5")
      .to(".two", { duration: 0.7, opacity: 0, y: 10 }, "-=1")
      .from(".three", { duration: 0.7, opacity: 0, y: 10 })
      .to(".three", { duration: 0.7, opacity: 0, y: 10 }, "+=3")
      
      .from(".four", { duration: 0.7, scale: 0.2, opacity: 0 })
      .from(".fake-btn", { duration: 0.3, scale: 0.2, opacity: 0 })
      .to(".hbd-chatbox span", { duration: 0.05, visibility: "visible", stagger: 0.05 })
      .to(".fake-btn", { duration: 0.1, backgroundColor: "rgb(21, 161, 237)", opacity: 1 }, "+=4")
      .to(".four", { duration: 0.5, scale: 0.2, opacity: 0, y: -150 }, "+=1")
      
      .from(".idea-1", { duration: 0.7, ...ideaTextTrans })
      .to(".idea-1", { duration: 0.7, ...ideaTextTransLeave }, "+=2.5")
      .from(".idea-2", { duration: 0.7, ...ideaTextTrans })
      .to(".idea-2", { duration: 0.7, ...ideaTextTransLeave }, "+=2.5")
      
      .from(".idea-3", { duration: 0.7, ...ideaTextTrans })
      .to(".idea-3 strong", { duration: 0.5, scale: 1.2, x: 10, backgroundColor: "rgb(21, 161, 237)", color: "#fff" })
      .to(".idea-3", { duration: 0.7, ...ideaTextTransLeave }, "+=2.5")
      
      .from(".idea-4", { duration: 0.7, ...ideaTextTrans })
      .to(".idea-4", { duration: 0.7, ...ideaTextTransLeave }, "+=2.5")
      
      .from(".idea-5", { duration: 0.7, rotationX: 15, rotationZ: -10, skewY: "-5deg", y: 50, z: 10, opacity: 0 }, "+=1.5")
      .to(".idea-5 span", { duration: 0.7, rotation: 90, x: 8 }, "+=1.4")
      .to(".idea-5", { duration: 0.7, scale: 0.2, opacity: 0 }, "+=2")
      
      .from(".idea-6 span", { duration: 0.8, scale: 3, opacity: 0, rotation: 15, ease: "expo.out", stagger: 0.2 })
      .to(".idea-6 span", { duration: 0.8, scale: 3, opacity: 0, rotation: -15, ease: "expo.out", stagger: 0.2 }, "+=1.5")
      
      .from(".polaroid-container", { duration: 0.5, scale: 3.5, opacity: 0, x: 25, y: -25, rotationZ: -45 }, "-=2")
      .call(startSlideshow)
      
      .from(".hat", { duration: 0.5, x: -100, y: 350, rotation: -180, opacity: 0 })
      
      .from(".wish-hbd span", { duration: 0.7, opacity: 0, y: -50, rotation: 150, skewX: "30deg", ease: "elastic.out(1, 0.5)", stagger: 0.1 })
      .to(".wish-hbd span", { duration: 0.7, scale: 1.4, rotationY: 150, stagger: 0.1 })
      .to(".wish-hbd span", { duration: 0.7, scale: 1, rotationY: 0, color: "#ff69b4", ease: "expo.out", stagger: 0.1 }, "party")
      .from(".wish h5", { duration: 0.5, opacity: 0, y: 10, skewX: "-15deg" }, "party")
      
      .call(() => confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } }))
      
      .to(".six", { duration: 0.5, opacity: 0, y: 30, zIndex: "-1" }, "+=3")
      
      .from(".nine p, .action-btns", { duration: 1, ...ideaTextTrans, stagger: 0.2 })
      .to(".last-smile", { duration: 0.5, rotation: 90 }, "+=1");

    document.getElementById("replay").addEventListener("click", () => { tl.restart(); });

    document.getElementById("like-btn").addEventListener("click", () => {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#ff69b4', '#15a1ed', '#ffb86c'] });
    });

    document.getElementById("reply-btn").addEventListener("click", () => {
        window.open("https://www.instagram.com/direct/t/111685446894110/", "_blank");
    });
}