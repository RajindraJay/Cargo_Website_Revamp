$(document).ready(function(){
    console.log("map section working");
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
      
      var viewer = OpenSeadragon({
        id: "seadragon-viewer",
        prefixUrl: "http://openseadragon.github.io/openseadragon/images/",
        tileSources: duomo
      });
      
})