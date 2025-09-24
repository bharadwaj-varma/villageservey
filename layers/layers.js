ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32644").setExtent([439745.937818, 1823304.905083, 440591.173575, 1823817.830591]);
var wms_layers = [];

var lyr_Taskof20250911T081502516Zorthophoto1_0 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Task-of-2025-09-11T081502516Z-orthophoto (1)<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Taskof20250911T081502516Zorthophoto1_0.png",
            attributions: ' ',
            projection: 'EPSG:32644',
            alwaysInRange: true,
            imageExtent: [439935.145969, 1823262.686304, 440076.062302, 1823768.830493]
        })
    });
var format_village_buildings_1 = new ol.format.GeoJSON();
var features_village_buildings_1 = format_village_buildings_1.readFeatures(json_village_buildings_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32644'});
var jsonSource_village_buildings_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_village_buildings_1.addFeatures(features_village_buildings_1);
var lyr_village_buildings_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_village_buildings_1, 
                style: style_village_buildings_1,
                popuplayertitle: 'village_buildings',
                interactive: true,
                title: '<img src="styles/legend/village_buildings_1.png" /> village_buildings'
            });

lyr_Taskof20250911T081502516Zorthophoto1_0.setVisible(true);lyr_village_buildings_1.setVisible(true);
var layersList = [lyr_Taskof20250911T081502516Zorthophoto1_0,lyr_village_buildings_1];
lyr_village_buildings_1.set('fieldAliases', {'id': 'id', 'name': 'name', 'area': 'area', });
lyr_village_buildings_1.set('fieldImages', {'id': '', 'name': '', 'area': '', });
lyr_village_buildings_1.set('fieldLabels', {'id': 'no label', 'name': 'no label', 'area': 'no label', });
lyr_village_buildings_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});