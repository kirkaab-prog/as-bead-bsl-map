var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'Open Street Map',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_OpenTopoMap_1 = new ol.layer.Tile({
            'title': 'Open Topo Map',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatellite_2 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });

        var lyr_WorldBoundariesandPlaces_3 = new ol.layer.Tile({
            'title': 'World Boundaries and Places',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_ESRIWorldMap_4 = new ol.layer.Tile({
            'title': 'ESRI World Map',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_F4map2D_5 = new ol.layer.Tile({
            'title': 'F4map 2D',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile1.f4map.com/tiles/f4_2d/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleRoads_6 = new ol.layer.Tile({
            'title': 'Google Roads',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=h&x={x}&y={y}&z={z}'
            })
        });
var format_building_7 = new ol.format.GeoJSON();
var features_building_7 = format_building_7.readFeatures(json_building_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_7.addFeatures(features_building_7);
var lyr_building_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_7, 
                style: style_building_7,
                popuplayertitle: 'building',
                interactive: true,
    title: 'building<br />\
    <img src="styles/legend/building_7_0.png" /> way<br />' });
var format_LeVasa_8 = new ol.format.GeoJSON();
var features_LeVasa_8 = format_LeVasa_8.readFeatures(json_LeVasa_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LeVasa_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LeVasa_8.addFeatures(features_LeVasa_8);
var lyr_LeVasa_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LeVasa_8, 
                style: style_LeVasa_8,
                popuplayertitle: 'Le Vasa',
                interactive: true,
                title: '<img src="styles/legend/LeVasa_8.png" /> Le Vasa'
            });
var format_SamoaAmericanSamoaSAS_9 = new ol.format.GeoJSON();
var features_SamoaAmericanSamoaSAS_9 = format_SamoaAmericanSamoaSAS_9.readFeatures(json_SamoaAmericanSamoaSAS_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SamoaAmericanSamoaSAS_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SamoaAmericanSamoaSAS_9.addFeatures(features_SamoaAmericanSamoaSAS_9);
var lyr_SamoaAmericanSamoaSAS_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SamoaAmericanSamoaSAS_9, 
                style: style_SamoaAmericanSamoaSAS_9,
                popuplayertitle: 'Samoa American Samoa (SAS)',
                interactive: true,
                title: '<img src="styles/legend/SamoaAmericanSamoaSAS_9.png" /> Samoa American Samoa (SAS)'
            });
var format_Hawaiki_10 = new ol.format.GeoJSON();
var features_Hawaiki_10 = format_Hawaiki_10.readFeatures(json_Hawaiki_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Hawaiki_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Hawaiki_10.addFeatures(features_Hawaiki_10);
var lyr_Hawaiki_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Hawaiki_10, 
                style: style_Hawaiki_10,
                popuplayertitle: 'Hawaiki',
                interactive: true,
                title: '<img src="styles/legend/Hawaiki_10.png" /> Hawaiki'
            });
var format_Tui_Samoa_Savaii_11 = new ol.format.GeoJSON();
var features_Tui_Samoa_Savaii_11 = format_Tui_Samoa_Savaii_11.readFeatures(json_Tui_Samoa_Savaii_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tui_Samoa_Savaii_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tui_Samoa_Savaii_11.addFeatures(features_Tui_Samoa_Savaii_11);
var lyr_Tui_Samoa_Savaii_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tui_Samoa_Savaii_11, 
                style: style_Tui_Samoa_Savaii_11,
                popuplayertitle: 'Tui_Samoa_Savai\'i',
                interactive: true,
                title: '<img src="styles/legend/Tui_Samoa_Savaii_11.png" /> Tui_Samoa_Savai\'i'
            });
var format_Tui_Samoa_VaItupu_12 = new ol.format.GeoJSON();
var features_Tui_Samoa_VaItupu_12 = format_Tui_Samoa_VaItupu_12.readFeatures(json_Tui_Samoa_VaItupu_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tui_Samoa_VaItupu_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tui_Samoa_VaItupu_12.addFeatures(features_Tui_Samoa_VaItupu_12);
var lyr_Tui_Samoa_VaItupu_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tui_Samoa_VaItupu_12, 
                style: style_Tui_Samoa_VaItupu_12,
                popuplayertitle: 'Tui_Samoa_VaItupu',
                interactive: true,
                title: '<img src="styles/legend/Tui_Samoa_VaItupu_12.png" /> Tui_Samoa_VaItupu'
            });
var format_Tui_Samoa_Wallis__Fotuma_13 = new ol.format.GeoJSON();
var features_Tui_Samoa_Wallis__Fotuma_13 = format_Tui_Samoa_Wallis__Fotuma_13.readFeatures(json_Tui_Samoa_Wallis__Fotuma_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tui_Samoa_Wallis__Fotuma_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tui_Samoa_Wallis__Fotuma_13.addFeatures(features_Tui_Samoa_Wallis__Fotuma_13);
var lyr_Tui_Samoa_Wallis__Fotuma_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tui_Samoa_Wallis__Fotuma_13, 
                style: style_Tui_Samoa_Wallis__Fotuma_13,
                popuplayertitle: 'Tui_Samoa_Wallis_&_Fotuma',
                interactive: true,
                title: '<img src="styles/legend/Tui_Samoa_Wallis__Fotuma_13.png" /> Tui_Samoa_Wallis_&_Fotuma'
            });
var format_Tui_Samoa_Savusavu_14 = new ol.format.GeoJSON();
var features_Tui_Samoa_Savusavu_14 = format_Tui_Samoa_Savusavu_14.readFeatures(json_Tui_Samoa_Savusavu_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tui_Samoa_Savusavu_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tui_Samoa_Savusavu_14.addFeatures(features_Tui_Samoa_Savusavu_14);
var lyr_Tui_Samoa_Savusavu_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tui_Samoa_Savusavu_14, 
                style: style_Tui_Samoa_Savusavu_14,
                popuplayertitle: 'Tui_Samoa_Savusavu',
                interactive: true,
                title: '<img src="styles/legend/Tui_Samoa_Savusavu_14.png" /> Tui_Samoa_Savusavu'
            });
var format_Tui_Samoa_15 = new ol.format.GeoJSON();
var features_Tui_Samoa_15 = format_Tui_Samoa_15.readFeatures(json_Tui_Samoa_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tui_Samoa_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tui_Samoa_15.addFeatures(features_Tui_Samoa_15);
var lyr_Tui_Samoa_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Tui_Samoa_15, 
                style: style_Tui_Samoa_15,
                popuplayertitle: 'Tui_Samoa',
                interactive: true,
                title: '<img src="styles/legend/Tui_Samoa_15.png" /> Tui_Samoa'
            });
var format_Manatua_16 = new ol.format.GeoJSON();
var features_Manatua_16 = format_Manatua_16.readFeatures(json_Manatua_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Manatua_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Manatua_16.addFeatures(features_Manatua_16);
var lyr_Manatua_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Manatua_16, 
                style: style_Manatua_16,
                popuplayertitle: 'Manatua',
                interactive: true,
                title: '<img src="styles/legend/Manatua_16.png" /> Manatua'
            });
var format_Manatua_Arutanga_17 = new ol.format.GeoJSON();
var features_Manatua_Arutanga_17 = format_Manatua_Arutanga_17.readFeatures(json_Manatua_Arutanga_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Manatua_Arutanga_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Manatua_Arutanga_17.addFeatures(features_Manatua_Arutanga_17);
var lyr_Manatua_Arutanga_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Manatua_Arutanga_17, 
                style: style_Manatua_Arutanga_17,
                popuplayertitle: 'Manatua_Arutanga',
                interactive: true,
                title: '<img src="styles/legend/Manatua_Arutanga_17.png" /> Manatua_Arutanga'
            });
var format_Manatua_Cook_Islands_18 = new ol.format.GeoJSON();
var features_Manatua_Cook_Islands_18 = format_Manatua_Cook_Islands_18.readFeatures(json_Manatua_Cook_Islands_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Manatua_Cook_Islands_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Manatua_Cook_Islands_18.addFeatures(features_Manatua_Cook_Islands_18);
var lyr_Manatua_Cook_Islands_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Manatua_Cook_Islands_18, 
                style: style_Manatua_Cook_Islands_18,
                popuplayertitle: 'Manatua_Cook_Islands',
                interactive: true,
                title: '<img src="styles/legend/Manatua_Cook_Islands_18.png" /> Manatua_Cook_Islands'
            });
var format_Manatua_Tahaa_19 = new ol.format.GeoJSON();
var features_Manatua_Tahaa_19 = format_Manatua_Tahaa_19.readFeatures(json_Manatua_Tahaa_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Manatua_Tahaa_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Manatua_Tahaa_19.addFeatures(features_Manatua_Tahaa_19);
var lyr_Manatua_Tahaa_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Manatua_Tahaa_19, 
                style: style_Manatua_Tahaa_19,
                popuplayertitle: 'Manatua_Taha\'a',
                interactive: true,
                title: '<img src="styles/legend/Manatua_Tahaa_19.png" /> Manatua_Taha\'a'
            });
var format_Manatua_Niue_20 = new ol.format.GeoJSON();
var features_Manatua_Niue_20 = format_Manatua_Niue_20.readFeatures(json_Manatua_Niue_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Manatua_Niue_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Manatua_Niue_20.addFeatures(features_Manatua_Niue_20);
var lyr_Manatua_Niue_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Manatua_Niue_20, 
                style: style_Manatua_Niue_20,
                popuplayertitle: 'Manatua_Niue',
                interactive: true,
                title: '<img src="styles/legend/Manatua_Niue_20.png" /> Manatua_Niue'
            });
var format_Outputlinelayer_21 = new ol.format.GeoJSON();
var features_Outputlinelayer_21 = format_Outputlinelayer_21.readFeatures(json_Outputlinelayer_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Outputlinelayer_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Outputlinelayer_21.addFeatures(features_Outputlinelayer_21);
var lyr_Outputlinelayer_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Outputlinelayer_21, 
                style: style_Outputlinelayer_21,
                popuplayertitle: 'Output line layer',
                interactive: true,
                title: '<img src="styles/legend/Outputlinelayer_21.png" /> Output line layer'
            });
var format_HawaikiBranch_22 = new ol.format.GeoJSON();
var features_HawaikiBranch_22 = format_HawaikiBranch_22.readFeatures(json_HawaikiBranch_22, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HawaikiBranch_22 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HawaikiBranch_22.addFeatures(features_HawaikiBranch_22);
var lyr_HawaikiBranch_22 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HawaikiBranch_22, 
                style: style_HawaikiBranch_22,
                popuplayertitle: 'Hawaiki Branch',
                interactive: true,
                title: '<img src="styles/legend/HawaikiBranch_22.png" /> Hawaiki Branch'
            });
var format_Outputlinelayer_23 = new ol.format.GeoJSON();
var features_Outputlinelayer_23 = format_Outputlinelayer_23.readFeatures(json_Outputlinelayer_23, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Outputlinelayer_23 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Outputlinelayer_23.addFeatures(features_Outputlinelayer_23);
var lyr_Outputlinelayer_23 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Outputlinelayer_23, 
                style: style_Outputlinelayer_23,
                popuplayertitle: 'Output line layer',
                interactive: true,
                title: '<img src="styles/legend/Outputlinelayer_23.png" /> Output line layer'
            });
var format_BulikulaFijiTahiti_24 = new ol.format.GeoJSON();
var features_BulikulaFijiTahiti_24 = format_BulikulaFijiTahiti_24.readFeatures(json_BulikulaFijiTahiti_24, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BulikulaFijiTahiti_24 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BulikulaFijiTahiti_24.addFeatures(features_BulikulaFijiTahiti_24);
var lyr_BulikulaFijiTahiti_24 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BulikulaFijiTahiti_24, 
                style: style_BulikulaFijiTahiti_24,
                popuplayertitle: 'Bulikula (Fiji-Tahiti)',
                interactive: true,
                title: '<img src="styles/legend/BulikulaFijiTahiti_24.png" /> Bulikula (Fiji-Tahiti)'
            });
var format_Outputlinelayer_25 = new ol.format.GeoJSON();
var features_Outputlinelayer_25 = format_Outputlinelayer_25.readFeatures(json_Outputlinelayer_25, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Outputlinelayer_25 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Outputlinelayer_25.addFeatures(features_Outputlinelayer_25);
var lyr_Outputlinelayer_25 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Outputlinelayer_25, 
                style: style_Outputlinelayer_25,
                popuplayertitle: 'Output line layer',
                interactive: true,
                title: '<img src="styles/legend/Outputlinelayer_25.png" /> Output line layer'
            });
var format_Outputlinelayer_26 = new ol.format.GeoJSON();
var features_Outputlinelayer_26 = format_Outputlinelayer_26.readFeatures(json_Outputlinelayer_26, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Outputlinelayer_26 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Outputlinelayer_26.addFeatures(features_Outputlinelayer_26);
var lyr_Outputlinelayer_26 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Outputlinelayer_26, 
                style: style_Outputlinelayer_26,
                popuplayertitle: 'Output line layer',
                interactive: true,
                title: '<img src="styles/legend/Outputlinelayer_26.png" /> Output line layer'
            });
var format_Outputlinelayer_27 = new ol.format.GeoJSON();
var features_Outputlinelayer_27 = format_Outputlinelayer_27.readFeatures(json_Outputlinelayer_27, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Outputlinelayer_27 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Outputlinelayer_27.addFeatures(features_Outputlinelayer_27);
var lyr_Outputlinelayer_27 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Outputlinelayer_27, 
                style: style_Outputlinelayer_27,
                popuplayertitle: 'Output line layer',
                interactive: true,
                title: '<img src="styles/legend/Outputlinelayer_27.png" /> Output line layer'
            });
var format_CNMItoHawaii_28 = new ol.format.GeoJSON();
var features_CNMItoHawaii_28 = format_CNMItoHawaii_28.readFeatures(json_CNMItoHawaii_28, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CNMItoHawaii_28 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CNMItoHawaii_28.addFeatures(features_CNMItoHawaii_28);
var lyr_CNMItoHawaii_28 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CNMItoHawaii_28, 
                style: style_CNMItoHawaii_28,
                popuplayertitle: 'CNMI to Hawaii',
                interactive: true,
                title: '<img src="styles/legend/CNMItoHawaii_28.png" /> CNMI to Hawaii'
            });
var format_BLASTtoTaukml_29 = new ol.format.GeoJSON();
var features_BLASTtoTaukml_29 = format_BLASTtoTaukml_29.readFeatures(json_BLASTtoTaukml_29, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLASTtoTaukml_29 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLASTtoTaukml_29.addFeatures(features_BLASTtoTaukml_29);
var lyr_BLASTtoTaukml_29 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLASTtoTaukml_29, 
                style: style_BLASTtoTaukml_29,
                popuplayertitle: 'BLAST to Tau.kml',
                interactive: true,
                title: '<img src="styles/legend/BLASTtoTaukml_29.png" /> BLAST to Tau.kml'
            });
var format_BLASTtoOfuOlosegakml_30 = new ol.format.GeoJSON();
var features_BLASTtoOfuOlosegakml_30 = format_BLASTtoOfuOlosegakml_30.readFeatures(json_BLASTtoOfuOlosegakml_30, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BLASTtoOfuOlosegakml_30 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BLASTtoOfuOlosegakml_30.addFeatures(features_BLASTtoOfuOlosegakml_30);
var lyr_BLASTtoOfuOlosegakml_30 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BLASTtoOfuOlosegakml_30, 
                style: style_BLASTtoOfuOlosegakml_30,
                popuplayertitle: 'BLAST to Ofu & Olosega.kml',
                interactive: true,
                title: '<img src="styles/legend/BLASTtoOfuOlosegakml_30.png" /> BLAST to Ofu & Olosega.kml'
            });
var format_Outputlinelayer_31 = new ol.format.GeoJSON();
var features_Outputlinelayer_31 = format_Outputlinelayer_31.readFeatures(json_Outputlinelayer_31, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Outputlinelayer_31 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Outputlinelayer_31.addFeatures(features_Outputlinelayer_31);
var lyr_Outputlinelayer_31 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Outputlinelayer_31, 
                style: style_Outputlinelayer_31,
                popuplayertitle: 'Output line layer',
                interactive: true,
                title: '<img src="styles/legend/Outputlinelayer_31.png" /> Output line layer'
            });
var format_Iliiligpkg_32 = new ol.format.GeoJSON();
var features_Iliiligpkg_32 = format_Iliiligpkg_32.readFeatures(json_Iliiligpkg_32, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Iliiligpkg_32 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Iliiligpkg_32.addFeatures(features_Iliiligpkg_32);
cluster_Iliiligpkg_32 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Iliiligpkg_32
});
var lyr_Iliiligpkg_32 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Iliiligpkg_32, 
                style: style_Iliiligpkg_32,
                popuplayertitle: 'Iliili.gpkg',
                interactive: true,
    title: 'Iliili.gpkg<br />\
    <img src="styles/legend/Iliiligpkg_32_0.png" /> Iliili Calix Node Polygon<br />' });
var format_Leonegpkg_33 = new ol.format.GeoJSON();
var features_Leonegpkg_33 = format_Leonegpkg_33.readFeatures(json_Leonegpkg_33, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Leonegpkg_33 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Leonegpkg_33.addFeatures(features_Leonegpkg_33);
cluster_Leonegpkg_33 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Leonegpkg_33
});
var lyr_Leonegpkg_33 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Leonegpkg_33, 
                style: style_Leonegpkg_33,
                popuplayertitle: 'Leone.gpkg',
                interactive: true,
    title: 'Leone.gpkg<br />\
    <img src="styles/legend/Leonegpkg_33_0.png" /> Leone Calinx Node<br />' });
var format_Olotelegpkg_34 = new ol.format.GeoJSON();
var features_Olotelegpkg_34 = format_Olotelegpkg_34.readFeatures(json_Olotelegpkg_34, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Olotelegpkg_34 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Olotelegpkg_34.addFeatures(features_Olotelegpkg_34);
cluster_Olotelegpkg_34 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Olotelegpkg_34
});
var lyr_Olotelegpkg_34 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Olotelegpkg_34, 
                style: style_Olotelegpkg_34,
                popuplayertitle: 'Olotele.gpkg',
                interactive: true,
    title: 'Olotele.gpkg<br />\
    <img src="styles/legend/Olotelegpkg_34_0.png" /> Olotele Calix Node<br />' });
var format_Tafunagpkg_35 = new ol.format.GeoJSON();
var features_Tafunagpkg_35 = format_Tafunagpkg_35.readFeatures(json_Tafunagpkg_35, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Tafunagpkg_35 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Tafunagpkg_35.addFeatures(features_Tafunagpkg_35);
cluster_Tafunagpkg_35 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Tafunagpkg_35
});
var lyr_Tafunagpkg_35 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Tafunagpkg_35, 
                style: style_Tafunagpkg_35,
                popuplayertitle: 'Tafuna.gpkg',
                interactive: true,
    title: 'Tafuna.gpkg<br />\
    <img src="styles/legend/Tafunagpkg_35_0.png" /> Tafuna Calix Node<br />' });
var format_Satalagpkg_36 = new ol.format.GeoJSON();
var features_Satalagpkg_36 = format_Satalagpkg_36.readFeatures(json_Satalagpkg_36, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Satalagpkg_36 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Satalagpkg_36.addFeatures(features_Satalagpkg_36);
cluster_Satalagpkg_36 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Satalagpkg_36
});
var lyr_Satalagpkg_36 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Satalagpkg_36, 
                style: style_Satalagpkg_36,
                popuplayertitle: 'Satala.gpkg',
                interactive: true,
    title: 'Satala.gpkg<br />\
    <img src="styles/legend/Satalagpkg_36_0.png" /> Satala Calix Node<br />' });
var format_Fagatogogpkg_37 = new ol.format.GeoJSON();
var features_Fagatogogpkg_37 = format_Fagatogogpkg_37.readFeatures(json_Fagatogogpkg_37, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fagatogogpkg_37 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fagatogogpkg_37.addFeatures(features_Fagatogogpkg_37);
cluster_Fagatogogpkg_37 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Fagatogogpkg_37
});
var lyr_Fagatogogpkg_37 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Fagatogogpkg_37, 
                style: style_Fagatogogpkg_37,
                popuplayertitle: 'Fagatogo.gpkg',
                interactive: true,
    title: 'Fagatogo.gpkg<br />\
    <img src="styles/legend/Fagatogogpkg_37_0.png" /> Fagatogo Calix Node<br />' });
var format_Lauliigpkg_38 = new ol.format.GeoJSON();
var features_Lauliigpkg_38 = format_Lauliigpkg_38.readFeatures(json_Lauliigpkg_38, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Lauliigpkg_38 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Lauliigpkg_38.addFeatures(features_Lauliigpkg_38);
cluster_Lauliigpkg_38 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Lauliigpkg_38
});
var lyr_Lauliigpkg_38 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Lauliigpkg_38, 
                style: style_Lauliigpkg_38,
                popuplayertitle: 'Lauli\'i.gpkg',
                interactive: true,
    title: 'Lauli\'i.gpkg<br />\
    <img src="styles/legend/Lauliigpkg_38_0.png" /> Lauli\'i Calix Node<br />' });
var format_Fagaituagpkg_39 = new ol.format.GeoJSON();
var features_Fagaituagpkg_39 = format_Fagaituagpkg_39.readFeatures(json_Fagaituagpkg_39, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Fagaituagpkg_39 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Fagaituagpkg_39.addFeatures(features_Fagaituagpkg_39);
cluster_Fagaituagpkg_39 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Fagaituagpkg_39
});
var lyr_Fagaituagpkg_39 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Fagaituagpkg_39, 
                style: style_Fagaituagpkg_39,
                popuplayertitle: 'Faga\'itua.gpkg',
                interactive: true,
    title: 'Faga\'itua.gpkg<br />\
    <img src="styles/legend/Fagaituagpkg_39_0.png" /> Faga\'itua Calix Node<br />' });
var format_Alofaugpkg_40 = new ol.format.GeoJSON();
var features_Alofaugpkg_40 = format_Alofaugpkg_40.readFeatures(json_Alofaugpkg_40, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Alofaugpkg_40 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Alofaugpkg_40.addFeatures(features_Alofaugpkg_40);
cluster_Alofaugpkg_40 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Alofaugpkg_40
});
var lyr_Alofaugpkg_40 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Alofaugpkg_40, 
                style: style_Alofaugpkg_40,
                popuplayertitle: 'Alofau.gpkg',
                interactive: true,
    title: 'Alofau.gpkg<br />\
    <img src="styles/legend/Alofaugpkg_40_0.png" /> Alofau Calix Node<br />' });
var format_Taugpkg_41 = new ol.format.GeoJSON();
var features_Taugpkg_41 = format_Taugpkg_41.readFeatures(json_Taugpkg_41, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Taugpkg_41 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Taugpkg_41.addFeatures(features_Taugpkg_41);
cluster_Taugpkg_41 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Taugpkg_41
});
var lyr_Taugpkg_41 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Taugpkg_41, 
                style: style_Taugpkg_41,
                popuplayertitle: 'Tau.gpkg',
                interactive: true,
    title: 'Tau.gpkg<br />\
    <img src="styles/legend/Taugpkg_41_0.png" /> Tau Calix Node<br />' });
var format_Ofu_42 = new ol.format.GeoJSON();
var features_Ofu_42 = format_Ofu_42.readFeatures(json_Ofu_42, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ofu_42 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ofu_42.addFeatures(features_Ofu_42);
cluster_Ofu_42 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Ofu_42
});
var lyr_Ofu_42 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Ofu_42,
maxResolution:21.69393974951125,
 
                style: style_Ofu_42,
                popuplayertitle: 'Ofu',
                interactive: true,
    title: 'Ofu<br />\
    <img src="styles/legend/Ofu_42_0.png" /> Ofu Calix Node<br />' });
var format_Aunuugpkg_43 = new ol.format.GeoJSON();
var features_Aunuugpkg_43 = format_Aunuugpkg_43.readFeatures(json_Aunuugpkg_43, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Aunuugpkg_43 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Aunuugpkg_43.addFeatures(features_Aunuugpkg_43);
cluster_Aunuugpkg_43 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_Aunuugpkg_43
});
var lyr_Aunuugpkg_43 = new ol.layer.Vector({
                declutter: false,
                source:cluster_Aunuugpkg_43, 
                style: style_Aunuugpkg_43,
                popuplayertitle: 'Aunu\'u.gpkg',
                interactive: true,
    title: 'Aunu\'u.gpkg<br />\
    <img src="styles/legend/Aunuugpkg_43_0.png" /> Aunu\'u Calix Node<br />' });
var format_COMMUNITYANCHORINSTITUTIONSCAI_44 = new ol.format.GeoJSON();
var features_COMMUNITYANCHORINSTITUTIONSCAI_44 = format_COMMUNITYANCHORINSTITUTIONSCAI_44.readFeatures(json_COMMUNITYANCHORINSTITUTIONSCAI_44, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_COMMUNITYANCHORINSTITUTIONSCAI_44 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_COMMUNITYANCHORINSTITUTIONSCAI_44.addFeatures(features_COMMUNITYANCHORINSTITUTIONSCAI_44);
var lyr_COMMUNITYANCHORINSTITUTIONSCAI_44 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_COMMUNITYANCHORINSTITUTIONSCAI_44,
maxResolution:14.00223307613098,
 
                style: style_COMMUNITYANCHORINSTITUTIONSCAI_44,
                popuplayertitle: 'COMMUNITY ANCHOR INSTITUTIONS (CAI)',
                interactive: true,
    title: 'COMMUNITY ANCHOR INSTITUTIONS (CAI)<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_0.png" /> A.P. LUTALI EXECUTIVE OFFICE BUILDING<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_1.png" /> AGENCY FOR BETTER LIVING ENDEAVORS (ABLE)<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_2.png" /> AMERICAN SAMOA COMMUNITY COLLEGE<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_3.png" /> AMERICAN SAMOA MEDICAL CENTER AUTHORITY (LBJ HOSPITAL)<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_4.png" /> Dept of Health - AMOULI COMMUNITY HEALTH CENTER<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_5.png" /> Dept of Health - AUNUU COMMUNITY HEALTH CENTER<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_6.png" /> Dept of Health - FAGAALU PRIMARY CARE<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_7.png" /> Dept of Health - LEONE COMMUNITY HEALTH CENTER<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_8.png" /> Dept of Health - OFU COMMUNITY HEALTH CENTER<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_9.png" /> Dept of Health - TAU (LUMA) COMMUNITY HEALTH CENTER<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_10.png" /> Dept of Public Safety  - FAGA\'ITUA SUBSTATION<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_11.png" /> Dept of Public Safety  - OFU SUBSTATION<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_12.png" /> Dept of Public Safety  - TA\'U SUBSTATION<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_13.png" /> Dept of Public Safety - FAGATOGO POLICE<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_14.png" /> Dept of Public Safety - LEONE SUBSTATION<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_15.png" /> FELETI BARSTOW PUBLIC LIBRARY<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_16.png" /> HOPE HOUSE<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_17.png" /> ISLAND SMILES DENTAL CLINIC<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_18.png" /> JUVENILE CORRECTIONAL FACILITY<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_19.png" /> KANANAFOU THEOLOGICAL COLLEGE<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_20.png" /> SAELUA HEALTH CLINIC<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_21.png" /> TAFUNA CORRECTIONAL FACILITY<br />\
    <img src="styles/legend/COMMUNITYANCHORINSTITUTIONSCAI_44_22.png" /> UNIVERSITY OF HAWAII - AMERICAN SAMOA CAMPUS<br />' });
var format_NTIAUnservedLocations_45 = new ol.format.GeoJSON();
var features_NTIAUnservedLocations_45 = format_NTIAUnservedLocations_45.readFeatures(json_NTIAUnservedLocations_45, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NTIAUnservedLocations_45 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NTIAUnservedLocations_45.addFeatures(features_NTIAUnservedLocations_45);
var lyr_NTIAUnservedLocations_45 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NTIAUnservedLocations_45, 
                style: style_NTIAUnservedLocations_45,
                popuplayertitle: 'NTIA Unserved Locations',
                interactive: true,
                title: '<img src="styles/legend/NTIAUnservedLocations_45.png" /> NTIA Unserved Locations'
            });
var group_BSLCountbyCOCalixNode = new ol.layer.Group({
                                layers: [lyr_Iliiligpkg_32,lyr_Leonegpkg_33,lyr_Olotelegpkg_34,lyr_Tafunagpkg_35,lyr_Satalagpkg_36,lyr_Fagatogogpkg_37,lyr_Lauliigpkg_38,lyr_Fagaituagpkg_39,lyr_Alofaugpkg_40,lyr_Taugpkg_41,lyr_Ofu_42,lyr_Aunuugpkg_43,],
                                fold: 'open',
                                title: 'BSL Count by CO Calix Node'});
var group_ASTCA_TRAINING_CENTER_SHAPEFILE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ASTCA_TRAINING_CENTER_SHAPEFILE'});
var group_Lines = new ol.layer.Group({
                                layers: [lyr_LeVasa_8,lyr_SamoaAmericanSamoaSAS_9,lyr_Hawaiki_10,lyr_Tui_Samoa_Savaii_11,lyr_Tui_Samoa_VaItupu_12,lyr_Tui_Samoa_Wallis__Fotuma_13,lyr_Tui_Samoa_Savusavu_14,lyr_Tui_Samoa_15,lyr_Manatua_16,lyr_Manatua_Arutanga_17,lyr_Manatua_Cook_Islands_18,lyr_Manatua_Tahaa_19,lyr_Manatua_Niue_20,lyr_Outputlinelayer_21,lyr_HawaikiBranch_22,lyr_Outputlinelayer_23,lyr_BulikulaFijiTahiti_24,lyr_Outputlinelayer_25,lyr_Outputlinelayer_26,lyr_Outputlinelayer_27,lyr_CNMItoHawaii_28,lyr_BLASTtoTaukml_29,lyr_BLASTtoOfuOlosegakml_30,lyr_Outputlinelayer_31,],
                                fold: 'open',
                                title: 'Lines'});
var group_ASTCA_NODE_COVERAGE = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'ASTCA_NODE_COVERAGE'});

lyr_OpenStreetMap_0.setVisible(true);lyr_OpenTopoMap_1.setVisible(true);lyr_GoogleSatellite_2.setVisible(true);lyr_WorldBoundariesandPlaces_3.setVisible(true);lyr_ESRIWorldMap_4.setVisible(true);lyr_F4map2D_5.setVisible(true);lyr_GoogleRoads_6.setVisible(true);lyr_building_7.setVisible(true);lyr_LeVasa_8.setVisible(true);lyr_SamoaAmericanSamoaSAS_9.setVisible(true);lyr_Hawaiki_10.setVisible(true);lyr_Tui_Samoa_Savaii_11.setVisible(true);lyr_Tui_Samoa_VaItupu_12.setVisible(true);lyr_Tui_Samoa_Wallis__Fotuma_13.setVisible(true);lyr_Tui_Samoa_Savusavu_14.setVisible(true);lyr_Tui_Samoa_15.setVisible(true);lyr_Manatua_16.setVisible(true);lyr_Manatua_Arutanga_17.setVisible(true);lyr_Manatua_Cook_Islands_18.setVisible(true);lyr_Manatua_Tahaa_19.setVisible(true);lyr_Manatua_Niue_20.setVisible(true);lyr_Outputlinelayer_21.setVisible(true);lyr_HawaikiBranch_22.setVisible(true);lyr_Outputlinelayer_23.setVisible(true);lyr_BulikulaFijiTahiti_24.setVisible(true);lyr_Outputlinelayer_25.setVisible(true);lyr_Outputlinelayer_26.setVisible(true);lyr_Outputlinelayer_27.setVisible(true);lyr_CNMItoHawaii_28.setVisible(true);lyr_BLASTtoTaukml_29.setVisible(true);lyr_BLASTtoOfuOlosegakml_30.setVisible(true);lyr_Outputlinelayer_31.setVisible(true);lyr_Iliiligpkg_32.setVisible(true);lyr_Leonegpkg_33.setVisible(true);lyr_Olotelegpkg_34.setVisible(true);lyr_Tafunagpkg_35.setVisible(true);lyr_Satalagpkg_36.setVisible(true);lyr_Fagatogogpkg_37.setVisible(true);lyr_Lauliigpkg_38.setVisible(true);lyr_Fagaituagpkg_39.setVisible(true);lyr_Alofaugpkg_40.setVisible(true);lyr_Taugpkg_41.setVisible(true);lyr_Ofu_42.setVisible(true);lyr_Aunuugpkg_43.setVisible(true);lyr_COMMUNITYANCHORINSTITUTIONSCAI_44.setVisible(true);lyr_NTIAUnservedLocations_45.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_OpenTopoMap_1,lyr_GoogleSatellite_2,lyr_WorldBoundariesandPlaces_3,lyr_ESRIWorldMap_4,lyr_F4map2D_5,lyr_GoogleRoads_6,lyr_building_7,group_Lines,group_BSLCountbyCOCalixNode,lyr_COMMUNITYANCHORINSTITUTIONSCAI_44,lyr_NTIAUnservedLocations_45];
lyr_building_7.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'religion': 'religion', 'amenity': 'amenity', 'aeroway': 'aeroway', });
lyr_LeVasa_8.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_SamoaAmericanSamoaSAS_9.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Hawaiki_10.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_Tui_Samoa_Savaii_11.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_Tui_Samoa_VaItupu_12.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_Tui_Samoa_Wallis__Fotuma_13.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_Tui_Samoa_Savusavu_14.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_Tui_Samoa_15.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_Manatua_16.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_Manatua_Arutanga_17.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_Manatua_Cook_Islands_18.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Manatua_Tahaa_19.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Manatua_Niue_20.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_Outputlinelayer_21.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_HawaikiBranch_22.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Outputlinelayer_23.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_BulikulaFijiTahiti_24.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Outputlinelayer_25.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Outputlinelayer_26.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Outputlinelayer_27.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_CNMItoHawaii_28.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_BLASTtoTaukml_29.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_BLASTtoOfuOlosegakml_30.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'BLAST To The Manua Islands', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_Outputlinelayer_31.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'folders': 'folders', 'altitude': 'altitude', 'alt_mode': 'alt_mode', 'time_begin': 'time_begin', 'time_end': 'time_end', 'time_when': 'time_when', });
lyr_Iliiligpkg_32.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Leonegpkg_33.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Olotelegpkg_34.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Tafunagpkg_35.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Satalagpkg_36.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Fagatogogpkg_37.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Lauliigpkg_38.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Fagaituagpkg_39.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Alofaugpkg_40.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Taugpkg_41.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Ofu_42.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': 'name', });
lyr_Aunuugpkg_43.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'name': '% of TOTAL BSLs', 'PCT_COUNT': '# of BSLs Within Calix Node', 'Percentage of Total BSLs': '% of Total BSLs', });
lyr_COMMUNITYANCHORINSTITUTIONSCAI_44.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'type': 'CAI TYPE', 'entity_name': 'CAI NAME', 'location_id': 'CAI LOCATION ID', 'project_id': 'BEAD PROJECT ID', 'address_primary': 'address_primary', 'latitude': 'LATITUDE', 'longitude': 'LONGTITUDE', 'technology': 'PROPOSED TECHNOLOGY', 'upload_speed_anticipated': 'PROPOSED UPLOAD SPEED', 'download_speed_anticipated': 'PROPOSED DOWNLOAD SPEED', 'TRACTCE': 'PFA #', });
lyr_NTIAUnservedLocations_45.set('fieldAliases', {'fid_1': 'fid_1', 'fid': 'fid', 'location_id': 'location_id', 'block_geoid': 'block_geoid', 'h3_res8_id': 'h3_res8_id', 'address': 'Street Address', 'latitude': 'latitude', 'longitude': 'longitude', 'classification': 'classification', 'wired_dl25_ul3_r': 'wired_dl25_ul3_r', 'wired_dl100_ul20_r': 'wired_dl100_ul20_r', 'terrestrial_dl25_ul3_r': 'terrestrial_dl25_ul3_r', 'terrestrial_dl100_ul20_r': 'terrestrial_dl100_ul20_r', 'wiredlfw_dl25_ul3_r': 'wiredlfw_dl25_ul3_r', 'wiredlfw_dl100_ul20_r': 'wiredlfw_dl100_ul20_r', 'wired_dl25_ul3_b': 'wired_dl25_ul3_b', 'wired_dl100_ul20_b': 'wired_dl100_ul20_b', 'terrestrial_dl25_ul3_b': 'terrestrial_dl25_ul3_b', 'terrestrial_dl100_ul20_b': 'terrestrial_dl100_ul20_b', 'wiredlfw_dl25_ul3_b': 'wiredlfw_dl25_ul3_b', 'wiredlfw_dl100_ul20_b': 'wiredlfw_dl100_ul20_b', 'NTIA Location ID': 'NTIA Location ID', });
lyr_building_7.set('fieldImages', {'fid': '', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'building': 'TextEdit', 'religion': 'TextEdit', 'amenity': 'TextEdit', 'aeroway': 'TextEdit', });
lyr_LeVasa_8.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_SamoaAmericanSamoaSAS_9.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Hawaiki_10.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_Tui_Samoa_Savaii_11.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_Tui_Samoa_VaItupu_12.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_Tui_Samoa_Wallis__Fotuma_13.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_Tui_Samoa_Savusavu_14.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_Tui_Samoa_15.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_Manatua_16.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_Manatua_Arutanga_17.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_Manatua_Cook_Islands_18.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Manatua_Tahaa_19.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Manatua_Niue_20.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_Outputlinelayer_21.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_HawaikiBranch_22.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Outputlinelayer_23.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_BulikulaFijiTahiti_24.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Outputlinelayer_25.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Outputlinelayer_26.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_Outputlinelayer_27.set('fieldImages', {'fid': '', 'id': '', 'Name': '', 'description': 'TextEdit', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_CNMItoHawaii_28.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_BLASTtoTaukml_29.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_BLASTtoOfuOlosegakml_30.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', });
lyr_Outputlinelayer_31.set('fieldImages', {'fid': '', 'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'folders': 'TextEdit', 'altitude': 'TextEdit', 'alt_mode': 'TextEdit', 'time_begin': 'TextEdit', 'time_end': 'TextEdit', 'time_when': 'TextEdit', });
lyr_Iliiligpkg_32.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Leonegpkg_33.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Olotelegpkg_34.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Tafunagpkg_35.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Satalagpkg_36.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Fagatogogpkg_37.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Lauliigpkg_38.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Fagaituagpkg_39.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Alofaugpkg_40.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Taugpkg_41.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Ofu_42.set('fieldImages', {'fid_1': '', 'fid': 'TextEdit', 'name': 'TextEdit', });
lyr_Aunuugpkg_43.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'Hidden', 'name': 'TextEdit', 'PCT_COUNT': 'Hidden', 'Percentage of Total BSLs': 'ValueMap', });
lyr_COMMUNITYANCHORINSTITUTIONSCAI_44.set('fieldImages', {'fid_1': 'TextEdit', 'fid': 'Hidden', 'type': 'Classification', 'entity_name': 'TextEdit', 'location_id': 'UniqueValues', 'project_id': 'TextEdit', 'address_primary': 'Hidden', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'technology': 'TextEdit', 'upload_speed_anticipated': 'TextEdit', 'download_speed_anticipated': 'TextEdit', 'TRACTCE': 'TextEdit', });
lyr_NTIAUnservedLocations_45.set('fieldImages', {'fid_1': '', 'fid': 'TextEdit', 'location_id': 'Hidden', 'block_geoid': 'Hidden', 'h3_res8_id': 'Hidden', 'address': 'TextEdit', 'latitude': 'TextEdit', 'longitude': 'TextEdit', 'classification': 'TextEdit', 'wired_dl25_ul3_r': 'CheckBox', 'wired_dl100_ul20_r': 'CheckBox', 'terrestrial_dl25_ul3_r': 'CheckBox', 'terrestrial_dl100_ul20_r': 'CheckBox', 'wiredlfw_dl25_ul3_r': 'CheckBox', 'wiredlfw_dl100_ul20_r': 'CheckBox', 'wired_dl25_ul3_b': 'CheckBox', 'wired_dl100_ul20_b': 'CheckBox', 'terrestrial_dl25_ul3_b': 'CheckBox', 'terrestrial_dl100_ul20_b': 'CheckBox', 'wiredlfw_dl25_ul3_b': 'CheckBox', 'wiredlfw_dl100_ul20_b': 'CheckBox', 'NTIA Location ID': 'TextEdit', });
lyr_building_7.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'religion': 'no label', 'amenity': 'no label', 'aeroway': 'no label', });
lyr_LeVasa_8.set('fieldLabels', {'fid': 'no label', 'id': 'hidden field', 'Name': 'inline label - visible with data', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', 'folders': 'hidden field', 'altitude': 'hidden field', 'alt_mode': 'hidden field', 'time_begin': 'hidden field', 'time_end': 'hidden field', 'time_when': 'hidden field', });
lyr_SamoaAmericanSamoaSAS_9.set('fieldLabels', {'fid': 'no label', 'id': 'hidden field', 'Name': 'inline label - visible with data', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_Hawaiki_10.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_Tui_Samoa_Savaii_11.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_Tui_Samoa_VaItupu_12.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_Tui_Samoa_Wallis__Fotuma_13.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_Tui_Samoa_Savusavu_14.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_Tui_Samoa_15.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_Manatua_16.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_Manatua_Arutanga_17.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_Manatua_Cook_Islands_18.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Manatua_Tahaa_19.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - always visible', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Manatua_Niue_20.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_Outputlinelayer_21.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_HawaikiBranch_22.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'Name': 'inline label - visible with data', 'description': 'hidden field', 'timestamp': 'hidden field', 'begin': 'hidden field', 'end': 'hidden field', 'altitudeMode': 'hidden field', 'tessellate': 'hidden field', 'extrude': 'hidden field', 'visibility': 'hidden field', 'drawOrder': 'hidden field', 'icon': 'hidden field', });
lyr_Outputlinelayer_23.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_BulikulaFijiTahiti_24.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Outputlinelayer_25.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Outputlinelayer_26.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Outputlinelayer_27.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_CNMItoHawaii_28.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_BLASTtoTaukml_29.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_BLASTtoOfuOlosegakml_30.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_Outputlinelayer_31.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'folders': 'no label', 'altitude': 'no label', 'alt_mode': 'no label', 'time_begin': 'no label', 'time_end': 'no label', 'time_when': 'no label', });
lyr_Iliiligpkg_32.set('fieldLabels', {'fid_1': 'no label', 'fid': 'hidden field', 'name': 'inline label - visible with data', });
lyr_Leonegpkg_33.set('fieldLabels', {'fid_1': 'no label', 'fid': 'hidden field', 'name': 'inline label - visible with data', });
lyr_Olotelegpkg_34.set('fieldLabels', {'fid_1': 'no label', 'fid': 'hidden field', 'name': 'inline label - visible with data', });
lyr_Tafunagpkg_35.set('fieldLabels', {'fid_1': 'no label', 'fid': 'hidden field', 'name': 'inline label - visible with data', });
lyr_Satalagpkg_36.set('fieldLabels', {'fid_1': 'no label', 'fid': 'hidden field', 'name': 'inline label - visible with data', });
lyr_Fagatogogpkg_37.set('fieldLabels', {'fid_1': 'no label', 'fid': 'hidden field', 'name': 'inline label - visible with data', });
lyr_Lauliigpkg_38.set('fieldLabels', {'fid_1': 'no label', 'fid': 'hidden field', 'name': 'inline label - visible with data', });
lyr_Fagaituagpkg_39.set('fieldLabels', {'fid_1': 'no label', 'fid': 'hidden field', 'name': 'inline label - visible with data', });
lyr_Alofaugpkg_40.set('fieldLabels', {'fid_1': 'no label', 'fid': 'hidden field', 'name': 'inline label - visible with data', });
lyr_Taugpkg_41.set('fieldLabels', {'fid_1': 'no label', 'fid': 'hidden field', 'name': 'inline label - always visible', });
lyr_Ofu_42.set('fieldLabels', {'fid': 'no label', 'name': 'inline label - visible with data', });
lyr_Aunuugpkg_43.set('fieldLabels', {'fid_1': 'no label', 'name': 'inline label - visible with data', 'Percentage of Total BSLs': 'hidden field', });
lyr_COMMUNITYANCHORINSTITUTIONSCAI_44.set('fieldLabels', {'fid_1': 'hidden field', 'type': 'inline label - visible with data', 'entity_name': 'inline label - visible with data', 'location_id': 'inline label - visible with data', 'project_id': 'inline label - visible with data', 'latitude': 'inline label - visible with data', 'longitude': 'inline label - visible with data', 'technology': 'inline label - visible with data', 'upload_speed_anticipated': 'inline label - visible with data', 'download_speed_anticipated': 'inline label - visible with data', 'TRACTCE': 'inline label - visible with data', });
lyr_NTIAUnservedLocations_45.set('fieldLabels', {'fid': 'hidden field', 'address': 'inline label - visible with data', 'latitude': 'inline label - visible with data', 'longitude': 'inline label - visible with data', 'classification': 'inline label - visible with data', 'wired_dl25_ul3_r': 'hidden field', 'wired_dl100_ul20_r': 'hidden field', 'terrestrial_dl25_ul3_r': 'hidden field', 'terrestrial_dl100_ul20_r': 'hidden field', 'wiredlfw_dl25_ul3_r': 'hidden field', 'wiredlfw_dl100_ul20_r': 'hidden field', 'wired_dl25_ul3_b': 'hidden field', 'wired_dl100_ul20_b': 'hidden field', 'terrestrial_dl25_ul3_b': 'hidden field', 'terrestrial_dl100_ul20_b': 'hidden field', 'wiredlfw_dl25_ul3_b': 'hidden field', 'wiredlfw_dl100_ul20_b': 'hidden field', 'NTIA Location ID': 'inline label - visible with data', });
lyr_NTIAUnservedLocations_45.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});