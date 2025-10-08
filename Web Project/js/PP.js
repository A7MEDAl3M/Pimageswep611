 // Dine In animation
        document.querySelector('.dinein-btn').addEventListener('click', function() {
            this.classList.add('dinein-animate');
            setTimeout(() => {
                this.classList.remove('dinein-animate');
                window.location.href = 'dinein.html'; // Change to your dine in page
            }, 700);
        });

        // Delivery animation
        const deliveryBtn = document.querySelector('.delivery-btn');
        const bikeImg = deliveryBtn.querySelector('.bike');
        deliveryBtn.addEventListener('click', function() {
            bikeImg.style.display = 'block';
            deliveryBtn.classList.add('bike-animate');
            setTimeout(() => {
                deliveryBtn.classList.remove('bike-animate');
                bikeImg.style.display = 'none';
                window.location.href = 'delivery.html'; // Change to your delivery page
            }, 1100);
        });