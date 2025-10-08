// Initialize the map
const map = L.map('map').setView([40.7128, -74.0060], 14);

// Add OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Add markers for restaurant and delivery location
const restaurantMarker = L.marker([40.7128, -74.0160]).addTo(map)
  .bindPopup('Restaurant: Pizza Palace')
  .openPopup();

const deliveryMarker = L.marker([40.7128, -74.0060]).addTo(map)
  .bindPopup('Delivery Address: 123 Main St');

// Add a moving delivery person marker (simulated)
const deliveryPersonMarker = L.marker([40.7128, -74.0110], {
  icon: L.divIcon({
    className: 'delivery-person-marker',
    html: '<div style="background-color:#4a6baf; color:white; padding:5px; border-radius:50%;">🚗</div>',
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  })
}).addTo(map)
  .bindPopup('Your delivery is on the way!');

// Draw a route line between restaurant and delivery location
const routeCoordinates = [
  [40.7128, -74.0160],
  [40.7128, -74.0110],
  [40.7128, -74.0060]
];

const routeLine = L.polyline(routeCoordinates, {
  color: '#4a6baf',
  weight: 4,
  opacity: 0.7,
  dashArray: '10, 10'
}).addTo(map);

// Fit map to show all markers
const group = new L.featureGroup([restaurantMarker, deliveryMarker, deliveryPersonMarker]);
map.fitBounds(group.getBounds().pad(0.1));

// Simulate delivery person movement (for demo purposes)
let moveIndex = 0;
const moveDeliveryPerson = () => {
  if (moveIndex < routeCoordinates.length) {
    deliveryPersonMarker.setLatLng(routeCoordinates[moveIndex]);
    moveIndex++;
    setTimeout(moveDeliveryPerson, 2000);
  }
};

// Start the movement after a short delay
setTimeout(moveDeliveryPerson, 1000);

// Add click event listeners for buttons
document.querySelector('.btn-primary').addEventListener('click', function() {
  alert('Calling delivery driver at (555) 123-4567...');
});

document.querySelector('.btn-secondary').addEventListener('click', function() {
  alert('Redirecting to customer support...');
});

// Add back arrow functionality
document.querySelector('.back-arrow').addEventListener('click', function() {
  if (confirm('Go back to previous page?')) {
    window.history.back();
  }
});