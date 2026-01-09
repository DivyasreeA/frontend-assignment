// document.addEventListener('DOMContentLoaded', () => {
    
//     // 1. Counter Animation
//     const counters = document.querySelectorAll('.counter');
//     counters.forEach(counter => {
//         const updateCount = () => {
//             const target = +counter.getAttribute('data-target');
//             const count = +counter.innerText;
//             if (count < target) {
//                 counter.innerText = Math.ceil(count + (target / 20));
//                 setTimeout(updateCount, 50);
//             } else { counter.innerText = target; }
//         };
//         updateCount();
//     });

//     // 2. Product Gallery Logic
//     const mainImg = document.getElementById('mainImg');
//     const thumbs = document.querySelectorAll('.t-thumb');
//     thumbs.forEach(thumb => {
//         thumb.addEventListener('click', () => {
//             mainImg.src = thumb.src.replace('t', 'bottle'); // Adjust filename logic
//             thumbs.forEach(t => t.classList.remove('active'));
//             thumb.classList.add('active');
//         });
//     });

//  const initPlanSelection = () => {
//     const cards = document.querySelectorAll('.sub-card');
//     const addToCartBtn = document.getElementById('addToCart');

//     cards.forEach(card => {
//         // 1. Initial State Check
//         if(card.dataset.plan === 'single') {
//             card.classList.add('active');
//             card.querySelector('input[name="purchaseType"]').checked = true;
//         } else {
//             card.classList.remove('active');
//             card.querySelector('input[name="purchaseType"]').checked = false;
//         }

//         // 2. Click Event for Plan Switching
//         card.addEventListener('click', (e) => {
//             // Prevent switching if clicking scent items or product info
//             if (e.target.closest('.fragrance-grid') || e.target.closest('.inclusion-box')) return;

//             cards.forEach(c => c.classList.remove('active'));
//             card.classList.add('active');
            
//             const planRadio = card.querySelector('input[name="purchaseType"]');
//             if (planRadio) planRadio.checked = true;
//         });
//     });

//     // 3. Add to Cart Logic
//     if (addToCartBtn) {
//         addToCartBtn.addEventListener('click', () => {
//             const active = document.querySelector('.sub-card.active');
//             if (!active) return;

//             const plan = active.dataset.plan;
            
//             if (plan === 'double') {
//                 const s1 = active.querySelector('input[name="scent1"]:checked').value;
//                 const s2 = active.querySelector('input[name="scent2"]:checked').value;
//                 alert(`Added to Cart: Double Subscription\nScent 1: ${s1}\nScent 2: ${s2}`);
//             } else {
//                 const s = active.querySelector('input[name="scent"]:checked').value;
//                 alert(`Added to Cart: Single Subscription\nScent: ${s}`);
//             }
//         });
//     }
// };

// // Start the script
// document.addEventListener('DOMContentLoaded', initPlanSelection);

//     // 5. Accordion Logic
//     document.querySelectorAll('.acc-header').forEach(header => {
//         header.addEventListener('click', () => {
//             const item = header.parentElement;
//             const wasActive = item.classList.contains('active');
//             document.querySelectorAll('.acc-item').forEach(i => {
//                 i.classList.remove('active');
//                 i.querySelector('.acc-icon').innerText = '+';
//             });
//             if(!wasActive) {
//                 item.classList.add('active');
//                 header.querySelector('.acc-icon').innerText = '−';
//             }
//         });
//     });
// });

// document.addEventListener('DOMContentLoaded', () => {
    
//     // 1. Counter Animation
//     const counters = document.querySelectorAll('.counter');
//     counters.forEach(counter => {
//         const updateCount = () => {
//             const target = +counter.getAttribute('data-target');
//             const count = +counter.innerText.replace('K+', '').replace('x', '');
//             if (count < target) {
//                 const nextVal = Math.ceil(count + (target / 20));
//                 // Maintain the suffix if needed
//                 const suffix = counter.getAttribute('data-target').includes('K') ? 'K+' : (counter.innerText.includes('x') ? 'x' : '');
//                 counter.innerText = nextVal + suffix;
//                 setTimeout(updateCount, 50);
//             } else { 
//                 const suffix = counter.getAttribute('data-target').includes('K') ? 'K+' : (counter.getAttribute('data-target') === "10" ? "x" : "");
//                 counter.innerText = target + suffix; 
//             }
//         };
//         updateCount();
//     });
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        
        // This captures EXACTLY what is in the HTML (%, %x, x, K+, etc.)
        // It simply removes the '0' to see what the "unit" is.
        const suffix = counter.innerText.replace('0', ''); 

        const updateCount = () => {
            // Get the current number by removing all non-digits
            const currentText = counter.innerText.replace(/[^0-9]/g, '');
            const current = +currentText;
            
            const increment = target / 20;

            if (current < target) {
                const nextVal = Math.ceil(current + increment);
                // We re-apply the specific suffix found earlier
                counter.innerText = (nextVal > target ? target : nextVal) + suffix;
                setTimeout(updateCount, 50);
            } else {
                counter.innerText = target + suffix;
            }
        };
        updateCount();
    });


    // 2. Product Gallery Logic
    const mainImg = document.getElementById('mainImg');
    const thumbs = document.querySelectorAll('.t-thumb');
    if (mainImg) {
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', () => {
                mainImg.src = thumb.src.replace('t', 'bottle');
                thumbs.forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
        });
    }

    // 3. Plan Selection Logic (Integrated here)
    const cards = document.querySelectorAll('.sub-card');
    const addToCartBtn = document.getElementById('addToCart');

    cards.forEach(card => {
        // Initial State Check: Single active, Double closed
        if (card.dataset.plan === 'single') {
            card.classList.add('active');
            const radio = card.querySelector('input[name="purchaseType"]');
            if(radio) radio.checked = true;
        } else {
            card.classList.remove('active');
            const radio = card.querySelector('input[name="purchaseType"]');
            if(radio) radio.checked = false;
        }

        // Click Event for Plan Switching
        card.addEventListener('click', (e) => {
            // Do not switch if clicking inside the fragrance selection or info box
            if (e.target.closest('.fragrance-grid') || e.target.closest('.inclusion-box')) return;

            cards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            const planRadio = card.querySelector('input[name="purchaseType"]');
            if (planRadio) planRadio.checked = true;
        });
    });

    // 4. Add to Cart Logic
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const active = document.querySelector('.sub-card.active');
            if (!active) return;

            const plan = active.dataset.plan;
            
            if (plan === 'double') {
                const s1 = active.querySelector('input[name="scent1"]:checked')?.value;
                const s2 = active.querySelector('input[name="scent2"]:checked')?.value;
                alert(`Added to Cart: Double Subscription\nScent 1: ${s1}\nScent 2: ${s2}`);
            } else {
                const s = active.querySelector('input[name="scent"]:checked')?.value;
                alert(`Added to Cart: Single Subscription\nScent: ${s}`);
            }
        });
    }

    // 5. Accordion Logic
    document.querySelectorAll('.acc-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const wasActive = item.classList.contains('active');
            document.querySelectorAll('.acc-item').forEach(i => {
                i.classList.remove('active');
                const icon = i.querySelector('.acc-icon');
                if(icon) icon.innerText = '+';
            });
            if(!wasActive) {
                item.classList.add('active');
                const icon = header.querySelector('.acc-icon');
                if(icon) icon.innerText = '−';
            }
        });
    });

    // Add this inside your existing DOMContentLoaded block
const metrics = document.querySelectorAll('.metric-card h2');
metrics.forEach(metric => {
    const target = parseInt(metric.innerText);
    let count = 0;
    const suffix = metric.innerText.replace(/[0-9]/g, ''); // Grabs %, h, or x
    
    const updateMetric = () => {
        const speed = target / 20;
        if (count < target) {
            count += Math.ceil(speed);
            metric.innerText = count + suffix;
            setTimeout(updateMetric, 50);
        } else {
            metric.innerText = target + suffix;
        }
    };
    updateMetric();
});
});