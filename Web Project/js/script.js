// Animation: shake icon on button click
function shakeIcon(icon) {
	icon.classList.add('shake-anim');
	setTimeout(() => {
		icon.classList.remove('shake-anim');
	}, 500);
}

// Dine In icon
const dineinBtn = document.querySelector('.dinein-btn');
if (dineinBtn) {
	dineinBtn.addEventListener('click', function() {
		const icon = dineinBtn.querySelector('.dinein');
		if (icon) shakeIcon(icon);
	});
}

// Delivery icon
const deliveryBtn = document.querySelector('.delivery-btn');
if (deliveryBtn) {
	deliveryBtn.addEventListener('click', function() {
		const icon = deliveryBtn.querySelector('.bike');
		if (icon) shakeIcon(icon);
	});
}

// Submit button icon (if exists)
const submitBtn = document.querySelector('.customer-form button');
if (submitBtn) {
	submitBtn.addEventListener('click', function(e) {
		const icon = submitBtn.querySelector('img');
		if (icon) shakeIcon(icon);
	});
}
