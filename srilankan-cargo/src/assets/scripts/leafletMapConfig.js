$(document).ready(function () {

  var map = null; // Variable to hold the map object

  var worldWideLatitude = JSON.parse(localStorage.getItem("worldWideLatitude"));
  var worldWideLongitude = JSON.parse(localStorage.getItem("worldWideLongitude"));
  var worldWideZoomlevel = JSON.parse(localStorage.getItem("worldWideZoomlevel"));
  console.log(worldWideLatitude);
  console.log(worldWideLongitude);
  console.log(worldWideZoomlevel);

  var mapDetails = JSON.parse(localStorage.getItem("mapFeature"));

  function initializeMap() {
    // Initialize the map
    map = L.map('leaf-map').setView([worldWideLatitude, worldWideLongitude],worldWideZoomlevel);

    var geojson = {
      "type": "FeatureCollection",
      "features": [
        ...mapDetails
      ]
    };

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      preferCanvas: true,
      language: 'en'
    }).addTo(map);

    L.geoJSON(geojson).addTo(map);

    L.geoJSON(geojson, {
      onEachFeature: function (feature, layer) {
        var popupContent = '<strong>' + feature.properties.name + '</strong><br>' +
          'Telephone: ' + feature.properties.telephone + '<br>' +
          'Email: ' + feature.properties.email + '<br>' +
          'Fax: ' + feature.properties.fax;
        layer.bindPopup(popupContent);
      },
      pointToLayer: function (feature, latlng) {
        return L.marker(latlng);
      }
    }).addTo(map);
  }

  // Check if the map is already initialized
  try {
    // Check if the map is already initialized
    if (!map || !map.hasLayer()) {
      initializeMap();
    }
  } catch (error) {
    $("#leaf-map").remove();
    $(".map-viewer-section").append('<div style="height:100%;z-index: 40;" id="leaf-map"></div>');
    initializeMap();

  }


})