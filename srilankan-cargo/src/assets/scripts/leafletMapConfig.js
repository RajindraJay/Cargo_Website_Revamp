$(document).ready(function(){
  
   var mapDetails=JSON.parse(localStorage.getItem("mapItem"));
   console.log(mapDetails);
    var map = L.map('leaf-map').setView([7.0698225,80.0828087],9);


    var geojson = {
        "type": "FeatureCollection",
        "features": [
                {
        "type": "Feature",
        "geometry": {
          "type": "Point",
          "coordinates": [79.8800584, 7.1748961]
        },
        "properties": {
          "name": "Brisbane",
          "telephone":"00 617 3860 6700",
          "email":"donna@gsacargo.com.au",
          "fax":"00 617 3860 6755",
          "address":"SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia"
        }
      },
      {
        "type": "Feature",
        "geometry": {
          "type": "Point",
          "coordinates": [79.8632075, 7.197639]
        },
        "properties": {
          "name": "Brisbane",
          "telephone":"12345",
          "email":"donna@gsacargo.com.au",
          "fax":"00 617 3860 6755",
          "address":"SriLankan Cargo<br/> C/o GSA Cargo Services<br/> P.O. Box 566<br/> Cannon Hill<br/> Brisbane QLD 4170<br/> Australia"
        }
      }
        ]
      };
      

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    preferCanvas: true,
    language: 'en'
}).addTo(map);

console.log(geojson);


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

//L.marker([51.5, -0.09]).addTo(map);
})