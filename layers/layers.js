var wms_layers = [];

var lyr_AP10NI_0 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://opendata.lgln.niedersachsen.de/doorman/noauth/ap10_basemap_wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "ni_ap10_farbe",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'AP10 NI',
                            popuplayertitle: 'AP10 NI',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_AP10NI_0, 0]);
var lyr_DOP20_1 = new ol.layer.Tile({
                            source: new ol.source.TileWMS(({
                              url: "https://opendata.lgln.niedersachsen.de/doorman/noauth/dop_wms",
                              attributions: ' ',
                              params: {
                                "LAYERS": "ni_dop20",
                                "TILED": "true",
                                "VERSION": "1.3.0"},
                            })),
                            title: 'DOP20',
                            popuplayertitle: 'DOP20',
                            type: '',
                            opacity: 1.000000,
                            
                            
                          });
              wms_layers.push([lyr_DOP20_1, 0]);

        var lyr_GoogleSatelliteHybrid_2 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 0.774000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Flurstcke_copy_3 = new ol.format.GeoJSON();
var features_Flurstcke_copy_3 = format_Flurstcke_copy_3.readFeatures(json_Flurstcke_copy_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Flurstcke_copy_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Flurstcke_copy_3.addFeatures(features_Flurstcke_copy_3);
var lyr_Flurstcke_copy_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Flurstcke_copy_3, 
                style: style_Flurstcke_copy_3,
                popuplayertitle: 'Flurstücke_copy',
                interactive: true,
                title: '<img src="styles/legend/Flurstcke_copy_3.png" /> Flurstücke_copy'
            });
var format_Trasse_4 = new ol.format.GeoJSON();
var features_Trasse_4 = format_Trasse_4.readFeatures(json_Trasse_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Trasse_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Trasse_4.addFeatures(features_Trasse_4);
var lyr_Trasse_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Trasse_4, 
                style: style_Trasse_4,
                popuplayertitle: 'Trasse',
                interactive: true,
    title: 'Trasse<br />\
    <img src="styles/legend/Trasse_4_0.png" /> GAS<br />\
    <img src="styles/legend/Trasse_4_1.png" /> MS Kabel<br />\
    <img src="styles/legend/Trasse_4_2.png" /> NS Kabel <br />' });
var format_Punktlayer_5 = new ol.format.GeoJSON();
var features_Punktlayer_5 = format_Punktlayer_5.readFeatures(json_Punktlayer_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Punktlayer_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Punktlayer_5.addFeatures(features_Punktlayer_5);
var lyr_Punktlayer_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Punktlayer_5, 
                style: style_Punktlayer_5,
                popuplayertitle: 'Punktlayer',
                interactive: true,
                title: '<img src="styles/legend/Punktlayer_5.png" /> Punktlayer'
            });
var format_BestandGasMD_6 = new ol.format.GeoJSON();
var features_BestandGasMD_6 = format_BestandGasMD_6.readFeatures(json_BestandGasMD_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BestandGasMD_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BestandGasMD_6.addFeatures(features_BestandGasMD_6);
var lyr_BestandGasMD_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BestandGasMD_6, 
                style: style_BestandGasMD_6,
                popuplayertitle: 'Bestand Gas MD',
                interactive: true,
                title: '<img src="styles/legend/BestandGasMD_6.png" /> Bestand Gas MD'
            });
var format_Bestand1kV_7 = new ol.format.GeoJSON();
var features_Bestand1kV_7 = format_Bestand1kV_7.readFeatures(json_Bestand1kV_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bestand1kV_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bestand1kV_7.addFeatures(features_Bestand1kV_7);
var lyr_Bestand1kV_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bestand1kV_7, 
                style: style_Bestand1kV_7,
                popuplayertitle: 'Bestand 1kV',
                interactive: true,
                title: '<img src="styles/legend/Bestand1kV_7.png" /> Bestand 1kV'
            });
var format_Bestand20kV_8 = new ol.format.GeoJSON();
var features_Bestand20kV_8 = format_Bestand20kV_8.readFeatures(json_Bestand20kV_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bestand20kV_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bestand20kV_8.addFeatures(features_Bestand20kV_8);
var lyr_Bestand20kV_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bestand20kV_8, 
                style: style_Bestand20kV_8,
                popuplayertitle: 'Bestand 20kV',
                interactive: true,
                title: '<img src="styles/legend/Bestand20kV_8.png" /> Bestand 20kV'
            });
var group_ALK = new ol.layer.Group({
                                layers: [lyr_Flurstcke_copy_3,],
                                fold: 'open',
                                title: 'ALK'});
var group_APundDTK = new ol.layer.Group({
                                layers: [lyr_AP10NI_0,],
                                fold: 'open',
                                title: 'AP und DTK'});

lyr_AP10NI_0.setVisible(false);lyr_DOP20_1.setVisible(true);lyr_GoogleSatelliteHybrid_2.setVisible(false);lyr_Flurstcke_copy_3.setVisible(true);lyr_Trasse_4.setVisible(true);lyr_Punktlayer_5.setVisible(true);lyr_BestandGasMD_6.setVisible(false);lyr_Bestand1kV_7.setVisible(false);lyr_Bestand20kV_8.setVisible(false);
var layersList = [group_APundDTK,lyr_DOP20_1,lyr_GoogleSatelliteHybrid_2,group_ALK,lyr_Trasse_4,lyr_Punktlayer_5,lyr_BestandGasMD_6,lyr_Bestand1kV_7,lyr_Bestand20kV_8];
lyr_Flurstcke_copy_3.set('fieldAliases', {'fid': 'fid', });
lyr_Trasse_4.set('fieldAliases', {'fid': 'fid', 'Bauweise': 'Bauweise', 'Kabeltyp': 'Kabeltyp', 'Grabenmaße': 'Grabenmaße', 'Medium': 'Medium', });
lyr_Punktlayer_5.set('fieldAliases', {'fid': 'fid', 'Beschriftung': 'Beschriftung', });
lyr_BestandGasMD_6.set('fieldAliases', {'fid': 'fid', });
lyr_Bestand1kV_7.set('fieldAliases', {'fid': 'fid', });
lyr_Bestand20kV_8.set('fieldAliases', {'fid': 'fid', });
lyr_Flurstcke_copy_3.set('fieldImages', {'fid': 'TextEdit', });
lyr_Trasse_4.set('fieldImages', {'fid': 'TextEdit', 'Bauweise': 'TextEdit', 'Kabeltyp': 'TextEdit', 'Grabenmaße': 'TextEdit', 'Medium': 'TextEdit', });
lyr_Punktlayer_5.set('fieldImages', {'fid': 'TextEdit', 'Beschriftung': '', });
lyr_BestandGasMD_6.set('fieldImages', {'fid': 'TextEdit', });
lyr_Bestand1kV_7.set('fieldImages', {'fid': 'TextEdit', });
lyr_Bestand20kV_8.set('fieldImages', {'fid': 'TextEdit', });
lyr_Flurstcke_copy_3.set('fieldLabels', {'fid': 'no label', });
lyr_Trasse_4.set('fieldLabels', {'fid': 'no label', 'Bauweise': 'no label', 'Kabeltyp': 'no label', 'Grabenmaße': 'no label', 'Medium': 'no label', });
lyr_Punktlayer_5.set('fieldLabels', {'fid': 'no label', 'Beschriftung': 'no label', });
lyr_BestandGasMD_6.set('fieldLabels', {'fid': 'no label', });
lyr_Bestand1kV_7.set('fieldLabels', {'fid': 'no label', });
lyr_Bestand20kV_8.set('fieldLabels', {'fid': 'no label', });
lyr_Bestand20kV_8.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});