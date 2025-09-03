require([
        "esri/Map",
        "esri/views/MapView",
        "esri/layers/FeatureLayer"
      ], function (Map, MapView, FeatureLayer) {
        var map = new Map({
          basemap: "hybrid"
        });

        var view = new MapView({
          container: "viewDiv",
          map: map,
          center: [-90.5, 40.6],
          zoom: 8
        });

        /********************
         * Add feature layer
         ********************/

        // Streams of the United States
        var streamLayer = new FeatureLayer({
           portalItem: {
            id: "0baca6c9ffd6499fb8e5fad50174c4e0"    
          }
        });
        map.add(streamLayer);
   
           // Known bald eagle nests in MO, IL, and IA (sorry the point size for the nests is tiny...)
        var nestLayer = new FeatureLayer({
           portalItem: {
            id: "adb3e03d4bf74d89b222eba9484aa261"    
          }
        });
        map.add(nestLayer);
   
 
        

 });