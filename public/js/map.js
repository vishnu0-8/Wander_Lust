const icon = L.divIcon({
    html: '<i class="fa-solid fa-location-dot fa-2x text-danger"></i>',
    className: ""
});

const map = L.map("map").setView([listing.geometry.coordinates[1],listing.geometry.coordinates[0]], 13);
L.tileLayer(`https://maps.geoapify.com/v1/tile/klokantech-basic/{z}/{x}/{y}.png?apiKey=${mapToken}`,
{
 attribution: "© Geoapify © OpenStreetMap contributors",
  maxZoom: 20,
 }
).addTo(map);
L.marker([listing.geometry.coordinates[1],listing.geometry.coordinates[0]],{icon:icon})
.addTo(map)
.bindTooltip(`<h6>${listing.location}</h6> <p>Exact Location Will Be Provided After Booking</p>`, {
        direction: "top",
        offset: [0, -10]})
.openPopup();
L.marker([coordinates[1], coordinates[0]], {
    icon: icon
}).addTo(map);