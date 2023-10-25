$(document).ready(function(){
    var selectedMap=localStorage.getItem("selectedmap");
    console.log(selectedMap);
    var duomo;
    switch(selectedMap){
      case "UL Network":
        var duomo = {
          Image: {
            xmlns: "http://schemas.microsoft.com/deepzoom/2008",
            Url:"https://mphussey.github.io/MyResultingDZI_files/",
            Format: "jpeg",
            Overlap: "1",
            TileSize: "254",
            Size: {
              Width:  "19168",
              Height: "12779"
            }
          }
        };
        break;
      case "Road Network":
        var duomo = {
          Image: {
            xmlns: "http://schemas.microsoft.com/deepzoom/2008",
            Url:"https://mphussey.github.io/SlaRoadMap_files/",
            Format: "jpeg",
            Overlap: "1",
            TileSize: "254",
            Size: {
              Width:  "8192",
              Height: "5480"
            }
          }
        };
        break;
      case "Partner Network":
        var duomo = {
          Image: {
            xmlns: "http://schemas.microsoft.com/deepzoom/2008",
            Url:"https://mphussey.github.io/PartnerMap_files/",
            Format: "jpeg",
            Overlap: "1",
            TileSize: "254",
            Size: {
              Width:  "8192",
              Height: "5000"
            }
          }
        };
        break;
    }
    
      
      var viewer = OpenSeadragon({
        id: "seadragon-viewer",
        prefixUrl: "http://openseadragon.github.io/openseadragon/images/",
        tileSources: duomo
      });
      
})