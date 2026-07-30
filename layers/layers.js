var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_Hillshade_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Hillshade<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/Hillshade_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [9520800.501746, 3229743.080368, 9544177.596683, 3270230.905914]
        })
    });
var lyr_DEM_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'DEM<br />\
    <img src="styles/legend/DEM_2_0.png" /> 889.0000<br />\
    <img src="styles/legend/DEM_2_1.png" /> 1881.0000<br />\
    <img src="styles/legend/DEM_2_2.png" /> 2873.0000<br />\
    <img src="styles/legend/DEM_2_3.png" /> 3865.0000<br />\
    <img src="styles/legend/DEM_2_4.png" /> 4857.0000<br />\
    <img src="styles/legend/DEM_2_5.png" /> 5849.0000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DEM_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [9520800.501746, 3229743.080368, 9544177.596683, 3270230.905914]
        })
    });
var format_Elevation_3 = new ol.format.GeoJSON();
var features_Elevation_3 = format_Elevation_3.readFeatures(json_Elevation_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Elevation_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Elevation_3.addFeatures(features_Elevation_3);
var lyr_Elevation_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Elevation_3, 
                style: style_Elevation_3,
                popuplayertitle: 'Elevation',
                interactive: true,
    title: 'Elevation<br />\
    <img src="styles/legend/Elevation_3_0.png" /> 1372 - 1757<br />\
    <img src="styles/legend/Elevation_3_1.png" /> 1757 - 2072<br />\
    <img src="styles/legend/Elevation_3_2.png" /> 2072 - 2398<br />\
    <img src="styles/legend/Elevation_3_3.png" /> 2398 - 2850<br />\
    <img src="styles/legend/Elevation_3_4.png" /> 2850 - 3337<br />' });
var format_PopulationArea_4 = new ol.format.GeoJSON();
var features_PopulationArea_4 = format_PopulationArea_4.readFeatures(json_PopulationArea_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PopulationArea_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PopulationArea_4.addFeatures(features_PopulationArea_4);
var lyr_PopulationArea_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PopulationArea_4, 
                style: style_PopulationArea_4,
                popuplayertitle: 'Population Area',
                interactive: true,
    title: 'Population Area<br />\
    <img src="styles/legend/PopulationArea_4_0.png" /> National Park<br />\
    <img src="styles/legend/PopulationArea_4_1.png" /> Population Area<br />' });
var format_PopulationDistribution_5 = new ol.format.GeoJSON();
var features_PopulationDistribution_5 = format_PopulationDistribution_5.readFeatures(json_PopulationDistribution_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PopulationDistribution_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PopulationDistribution_5.addFeatures(features_PopulationDistribution_5);
var lyr_PopulationDistribution_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PopulationDistribution_5, 
                style: style_PopulationDistribution_5,
                popuplayertitle: 'Population Distribution',
                interactive: true,
    title: 'Population Distribution<br />\
    <img src="styles/legend/PopulationDistribution_5_0.png" /> 0 - 1357<br />\
    <img src="styles/legend/PopulationDistribution_5_1.png" /> 1357 - 2210<br />\
    <img src="styles/legend/PopulationDistribution_5_2.png" /> 2210 - 2488<br />\
    <img src="styles/legend/PopulationDistribution_5_3.png" /> 2488 - 3050<br />\
    <img src="styles/legend/PopulationDistribution_5_4.png" /> 3050 - 3640<br />' });
var format_PopulationDensity_6 = new ol.format.GeoJSON();
var features_PopulationDensity_6 = format_PopulationDensity_6.readFeatures(json_PopulationDensity_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PopulationDensity_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PopulationDensity_6.addFeatures(features_PopulationDensity_6);
var lyr_PopulationDensity_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PopulationDensity_6, 
                style: style_PopulationDensity_6,
                popuplayertitle: 'Population Density',
                interactive: true,
    title: 'Population Density<br />\
    <img src="styles/legend/PopulationDensity_6_0.png" /> 0 - 30<br />\
    <img src="styles/legend/PopulationDensity_6_1.png" /> 30 - 101<br />\
    <img src="styles/legend/PopulationDensity_6_2.png" /> 101 - 130<br />\
    <img src="styles/legend/PopulationDensity_6_3.png" /> 130 - 147<br />\
    <img src="styles/legend/PopulationDensity_6_4.png" /> 147 - 235<br />' });
var format_centroid_7 = new ol.format.GeoJSON();
var features_centroid_7 = format_centroid_7.readFeatures(json_centroid_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_centroid_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_centroid_7.addFeatures(features_centroid_7);
var lyr_centroid_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_centroid_7, 
                style: style_centroid_7,
                popuplayertitle: 'centroid',
                interactive: false,
                title: '<img src="styles/legend/centroid_7.png" /> centroid'
            });
var format_WardBoundary_8 = new ol.format.GeoJSON();
var features_WardBoundary_8 = format_WardBoundary_8.readFeatures(json_WardBoundary_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_WardBoundary_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_WardBoundary_8.addFeatures(features_WardBoundary_8);
var lyr_WardBoundary_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_WardBoundary_8, 
                style: style_WardBoundary_8,
                popuplayertitle: 'Ward Boundary',
                interactive: false,
                title: '<img src="styles/legend/WardBoundary_8.png" /> Ward Boundary'
            });
var format_MunicipalBoundary_9 = new ol.format.GeoJSON();
var features_MunicipalBoundary_9 = format_MunicipalBoundary_9.readFeatures(json_MunicipalBoundary_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MunicipalBoundary_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MunicipalBoundary_9.addFeatures(features_MunicipalBoundary_9);
var lyr_MunicipalBoundary_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MunicipalBoundary_9, 
                style: style_MunicipalBoundary_9,
                popuplayertitle: 'Municipal Boundary',
                interactive: false,
                title: 'Municipal Boundary'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_Hillshade_1.setVisible(true);lyr_DEM_2.setVisible(true);lyr_Elevation_3.setVisible(true);lyr_PopulationArea_4.setVisible(true);lyr_PopulationDistribution_5.setVisible(true);lyr_PopulationDensity_6.setVisible(true);lyr_centroid_7.setVisible(true);lyr_WardBoundary_8.setVisible(true);lyr_MunicipalBoundary_9.setVisible(false);
var layersList = [lyr_OpenStreetMap_0,lyr_Hillshade_1,lyr_DEM_2,lyr_Elevation_3,lyr_PopulationArea_4,lyr_PopulationDistribution_5,lyr_PopulationDensity_6,lyr_centroid_7,lyr_WardBoundary_8,lyr_MunicipalBoundary_9];
lyr_Elevation_3.set('fieldAliases', {'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'NEW_WARD_N', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'Wards': 'Wards', 'Sex_Ratio': 'Sex_Ratio', 'Literacy': 'Literacy', 'Mar_A_M': 'Mar_A_M', 'Mar__A_F': 'Mar__A_F', 'Male': 'Male', 'Female': 'Female', 'Total': 'Total', 'Area': 'Area', 'Distributi': 'Distributi', 'elevation values_SAMPLE_1': 'elevation values_SAMPLE_1', });
lyr_PopulationArea_4.set('fieldAliases', {'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'NEW_WARD_N', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'Wards': 'Wards', 'Sex_Ratio': 'Sex_Ratio', 'Literacy': 'Literacy', 'Mar_A_M': 'Mar_A_M', 'Mar__A_F': 'Mar__A_F', 'Male': 'Male', 'Female': 'Female', 'Total': 'Total', 'Area': 'Area', 'Distributi': 'Distributi', });
lyr_PopulationDistribution_5.set('fieldAliases', {'DISTRICT': 'DISTRICT', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'NEW_WARD_N': 'NEW_WARD_N', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'Shape_Area': 'Shape_Area', 'UID_ward': 'UID_ward', 'pcode': 'pcode', 'UID': 'UID', 'UID_1': 'UID_1', 'PR_NAME': 'PR_NAME', 'mcode': 'mcode', 'dcode': 'dcode', 'wcode': 'wcode', 'ID': 'ID', 'Sex_Ratio': 'Sex_Ratio', 'Literacy': 'Literacy', 'Mar_A_M': 'Mar_A_M', 'Mar\_A_F': 'Mar\_A_F', 'Male': 'Male', 'Female': 'Female', 'Total': 'Total', 'Density': 'Density', });
lyr_PopulationDensity_6.set('fieldAliases', {'DISTRICT': 'DISTRICT', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'NEW_WARD_N': 'NEW_WARD_N', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'Shape_Area': 'Shape_Area', 'UID_ward': 'UID_ward', 'pcode': 'pcode', 'UID': 'UID', 'UID_1': 'UID_1', 'PR_NAME': 'PR_NAME', 'mcode': 'mcode', 'dcode': 'dcode', 'wcode': 'wcode', 'ID': 'ID', 'Sex_Ratio': 'Sex_Ratio', 'Literacy': 'Literacy', 'Mar_A_M': 'Mar_A_M', 'Mar\_A_F': 'Mar\_A_F', 'Male': 'Male', 'Female': 'Female', 'Total': 'Total', 'Density': 'Density', });
lyr_centroid_7.set('fieldAliases', {'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'NEW_WARD_N', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'CBS_Panchp': 'CBS_Panchp', 'CBS_Panc_1': 'CBS_Panc_1', 'CBS_Panc_2': 'CBS_Panc_2', 'CBS_Panc_3': 'CBS_Panc_3', 'CBS_Panc_4': 'CBS_Panc_4', 'CBS_Panc_5': 'CBS_Panc_5', 'CBS_Panc_6': 'CBS_Panc_6', });
lyr_WardBoundary_8.set('fieldAliases', {'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'NEW_WARD_N', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'CBS_Panchpokhari Thangpal(Sheet1)_Sex_Ratio': 'CBS_Panchpokhari Thangpal(Sheet1)_Sex_Ratio', 'CBS_Panchpokhari Thangpal(Sheet1)_Literacy': 'CBS_Panchpokhari Thangpal(Sheet1)_Literacy', 'CBS_Panchpokhari Thangpal(Sheet1)_Mar_A_M': 'CBS_Panchpokhari Thangpal(Sheet1)_Mar_A_M', 'CBS_Panchpokhari Thangpal(Sheet1)_Mar\_A_F': 'CBS_Panchpokhari Thangpal(Sheet1)_Mar\_A_F', 'CBS_Panchpokhari Thangpal(Sheet1)_Male': 'CBS_Panchpokhari Thangpal(Sheet1)_Male', 'CBS_Panchpokhari Thangpal(Sheet1)_Female': 'CBS_Panchpokhari Thangpal(Sheet1)_Female', 'CBS_Panchpokhari Thangpal(Sheet1)_Total': 'CBS_Panchpokhari Thangpal(Sheet1)_Total', });
lyr_MunicipalBoundary_9.set('fieldAliases', {'Province': 'Province', 'DCODE': 'DCODE', 'DISTRICT': 'DISTRICT', 'DAN': 'DAN', 'DAS': 'DAS', 'GaPa_NaPa': 'GaPa_NaPa', 'Type_GN': 'Type_GN', 'GN_CODE': 'GN_CODE', 'NEW_WARD_N': 'NEW_WARD_N', 'DDGNWW': 'DDGNWW', 'CENTER': 'CENTER', 'STATE_CODE': 'STATE_CODE', 'DDGN': 'DDGN', 'Area_SQKM': 'Area_SQKM', 'Shape_Area': 'Shape_Area', 'CBS_Panchp': 'CBS_Panchp', 'CBS_Panc_1': 'CBS_Panc_1', 'CBS_Panc_2': 'CBS_Panc_2', 'CBS_Panc_3': 'CBS_Panc_3', 'CBS_Panc_4': 'CBS_Panc_4', 'CBS_Panc_5': 'CBS_Panc_5', 'CBS_Panc_6': 'CBS_Panc_6', });
lyr_Elevation_3.set('fieldImages', {'Province': 'TextEdit', 'DCODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'DAN': 'TextEdit', 'DAS': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'GN_CODE': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'DDGNWW': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'DDGN': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'TextEdit', 'Wards': 'TextEdit', 'Sex_Ratio': 'TextEdit', 'Literacy': 'TextEdit', 'Mar_A_M': 'TextEdit', 'Mar__A_F': 'TextEdit', 'Male': 'TextEdit', 'Female': 'TextEdit', 'Total': 'TextEdit', 'Area': '', 'Distributi': '', 'elevation values_SAMPLE_1': 'TextEdit', });
lyr_PopulationArea_4.set('fieldImages', {'Province': 'TextEdit', 'DCODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'DAN': 'TextEdit', 'DAS': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'GN_CODE': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'DDGNWW': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'DDGN': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'TextEdit', 'Wards': 'TextEdit', 'Sex_Ratio': 'TextEdit', 'Literacy': 'TextEdit', 'Mar_A_M': 'TextEdit', 'Mar__A_F': 'TextEdit', 'Male': 'TextEdit', 'Female': 'TextEdit', 'Total': 'TextEdit', 'Area': 'TextEdit', 'Distributi': 'TextEdit', });
lyr_PopulationDistribution_5.set('fieldImages', {'DISTRICT': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'Shape_Area': 'TextEdit', 'UID_ward': 'Range', 'pcode': 'TextEdit', 'UID': 'TextEdit', 'UID_1': 'TextEdit', 'PR_NAME': 'TextEdit', 'mcode': 'TextEdit', 'dcode': 'Range', 'wcode': 'Range', 'ID': 'Range', 'Sex_Ratio': 'TextEdit', 'Literacy': 'TextEdit', 'Mar_A_M': 'TextEdit', 'Mar\_A_F': 'TextEdit', 'Male': 'TextEdit', 'Female': 'TextEdit', 'Total': 'TextEdit', 'Density': 'TextEdit', });
lyr_PopulationDensity_6.set('fieldImages', {'DISTRICT': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'Shape_Area': 'TextEdit', 'UID_ward': 'Range', 'pcode': 'TextEdit', 'UID': 'TextEdit', 'UID_1': 'TextEdit', 'PR_NAME': 'TextEdit', 'mcode': 'TextEdit', 'dcode': 'Range', 'wcode': 'Range', 'ID': 'Range', 'Sex_Ratio': 'TextEdit', 'Literacy': 'TextEdit', 'Mar_A_M': 'TextEdit', 'Mar\_A_F': 'TextEdit', 'Male': 'TextEdit', 'Female': 'TextEdit', 'Total': 'TextEdit', 'Density': 'TextEdit', });
lyr_centroid_7.set('fieldImages', {'Province': '', 'DCODE': '', 'DISTRICT': '', 'DAN': '', 'DAS': '', 'GaPa_NaPa': '', 'Type_GN': '', 'GN_CODE': '', 'NEW_WARD_N': '', 'DDGNWW': '', 'CENTER': '', 'STATE_CODE': '', 'DDGN': '', 'Area_SQKM': '', 'Shape_Area': '', 'CBS_Panchp': '', 'CBS_Panc_1': '', 'CBS_Panc_2': '', 'CBS_Panc_3': '', 'CBS_Panc_4': '', 'CBS_Panc_5': '', 'CBS_Panc_6': '', });
lyr_WardBoundary_8.set('fieldImages', {'Province': 'TextEdit', 'DCODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'DAN': 'TextEdit', 'DAS': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'GN_CODE': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'DDGNWW': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'DDGN': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'TextEdit', 'CBS_Panchpokhari Thangpal(Sheet1)_Sex_Ratio': 'TextEdit', 'CBS_Panchpokhari Thangpal(Sheet1)_Literacy': 'TextEdit', 'CBS_Panchpokhari Thangpal(Sheet1)_Mar_A_M': 'TextEdit', 'CBS_Panchpokhari Thangpal(Sheet1)_Mar\_A_F': 'TextEdit', 'CBS_Panchpokhari Thangpal(Sheet1)_Male': 'TextEdit', 'CBS_Panchpokhari Thangpal(Sheet1)_Female': 'TextEdit', 'CBS_Panchpokhari Thangpal(Sheet1)_Total': 'TextEdit', });
lyr_MunicipalBoundary_9.set('fieldImages', {'Province': 'TextEdit', 'DCODE': 'TextEdit', 'DISTRICT': 'TextEdit', 'DAN': 'TextEdit', 'DAS': 'TextEdit', 'GaPa_NaPa': 'TextEdit', 'Type_GN': 'TextEdit', 'GN_CODE': 'TextEdit', 'NEW_WARD_N': 'TextEdit', 'DDGNWW': 'TextEdit', 'CENTER': 'TextEdit', 'STATE_CODE': 'TextEdit', 'DDGN': 'TextEdit', 'Area_SQKM': 'TextEdit', 'Shape_Area': 'TextEdit', 'CBS_Panchp': 'TextEdit', 'CBS_Panc_1': 'TextEdit', 'CBS_Panc_2': 'TextEdit', 'CBS_Panc_3': 'TextEdit', 'CBS_Panc_4': 'TextEdit', 'CBS_Panc_5': 'TextEdit', 'CBS_Panc_6': 'TextEdit', });
lyr_Elevation_3.set('fieldLabels', {'Province': 'hidden field', 'DCODE': 'hidden field', 'DISTRICT': 'hidden field', 'DAN': 'hidden field', 'DAS': 'hidden field', 'GaPa_NaPa': 'hidden field', 'Type_GN': 'hidden field', 'GN_CODE': 'hidden field', 'NEW_WARD_N': 'inline label - visible with data', 'DDGNWW': 'hidden field', 'CENTER': 'hidden field', 'STATE_CODE': 'hidden field', 'DDGN': 'hidden field', 'Area_SQKM': 'hidden field', 'Shape_Area': 'hidden field', 'Wards': 'hidden field', 'Sex_Ratio': 'hidden field', 'Literacy': 'hidden field', 'Mar_A_M': 'hidden field', 'Mar__A_F': 'hidden field', 'Male': 'hidden field', 'Female': 'hidden field', 'Total': 'hidden field', 'Area': 'no label', 'Distributi': 'no label', 'elevation values_SAMPLE_1': 'inline label - visible with data', });
lyr_PopulationArea_4.set('fieldLabels', {'Province': 'hidden field', 'DCODE': 'hidden field', 'DISTRICT': 'hidden field', 'DAN': 'hidden field', 'DAS': 'hidden field', 'GaPa_NaPa': 'hidden field', 'Type_GN': 'hidden field', 'GN_CODE': 'hidden field', 'NEW_WARD_N': 'hidden field', 'DDGNWW': 'hidden field', 'CENTER': 'hidden field', 'STATE_CODE': 'hidden field', 'DDGN': 'hidden field', 'Area_SQKM': 'hidden field', 'Shape_Area': 'hidden field', 'Wards': 'hidden field', 'Sex_Ratio': 'hidden field', 'Literacy': 'hidden field', 'Mar_A_M': 'hidden field', 'Mar__A_F': 'hidden field', 'Male': 'hidden field', 'Female': 'hidden field', 'Total': 'hidden field', 'Area': 'no label', 'Distributi': 'inline label - visible with data', });
lyr_PopulationDistribution_5.set('fieldLabels', {'DISTRICT': 'hidden field', 'GaPa_NaPa': 'hidden field', 'Type_GN': 'hidden field', 'NEW_WARD_N': 'inline label - visible with data', 'CENTER': 'hidden field', 'STATE_CODE': 'hidden field', 'Shape_Area': 'hidden field', 'UID_ward': 'hidden field', 'pcode': 'hidden field', 'UID': 'hidden field', 'UID_1': 'hidden field', 'PR_NAME': 'hidden field', 'mcode': 'hidden field', 'dcode': 'hidden field', 'wcode': 'hidden field', 'ID': 'hidden field', 'Sex_Ratio': 'hidden field', 'Literacy': 'hidden field', 'Mar_A_M': 'hidden field', 'Mar\_A_F': 'hidden field', 'Male': 'hidden field', 'Female': 'hidden field', 'Total': 'inline label - visible with data', 'Density': 'hidden field', });
lyr_PopulationDensity_6.set('fieldLabels', {'DISTRICT': 'hidden field', 'GaPa_NaPa': 'hidden field', 'Type_GN': 'hidden field', 'NEW_WARD_N': 'inline label - visible with data', 'CENTER': 'hidden field', 'STATE_CODE': 'hidden field', 'Shape_Area': 'hidden field', 'UID_ward': 'hidden field', 'pcode': 'hidden field', 'UID': 'hidden field', 'UID_1': 'hidden field', 'PR_NAME': 'hidden field', 'mcode': 'hidden field', 'dcode': 'hidden field', 'wcode': 'hidden field', 'ID': 'hidden field', 'Sex_Ratio': 'hidden field', 'Literacy': 'hidden field', 'Mar_A_M': 'hidden field', 'Mar\_A_F': 'hidden field', 'Male': 'hidden field', 'Female': 'hidden field', 'Total': 'hidden field', 'Density': 'inline label - visible with data', });
lyr_centroid_7.set('fieldLabels', {'Province': 'inline label - visible with data', 'DCODE': 'no label', 'DISTRICT': 'no label', 'DAN': 'no label', 'DAS': 'no label', 'GaPa_NaPa': 'no label', 'Type_GN': 'no label', 'GN_CODE': 'no label', 'NEW_WARD_N': 'no label', 'DDGNWW': 'no label', 'CENTER': 'no label', 'STATE_CODE': 'no label', 'DDGN': 'no label', 'Area_SQKM': 'no label', 'Shape_Area': 'no label', 'CBS_Panchp': 'no label', 'CBS_Panc_1': 'no label', 'CBS_Panc_2': 'no label', 'CBS_Panc_3': 'no label', 'CBS_Panc_4': 'no label', 'CBS_Panc_5': 'no label', 'CBS_Panc_6': 'no label', });
lyr_WardBoundary_8.set('fieldLabels', {'Province': 'hidden field', 'DCODE': 'hidden field', 'DISTRICT': 'hidden field', 'DAN': 'hidden field', 'DAS': 'hidden field', 'GaPa_NaPa': 'hidden field', 'Type_GN': 'hidden field', 'GN_CODE': 'hidden field', 'NEW_WARD_N': 'inline label - visible with data', 'DDGNWW': 'hidden field', 'CENTER': 'hidden field', 'STATE_CODE': 'hidden field', 'DDGN': 'hidden field', 'Area_SQKM': 'hidden field', 'Shape_Area': 'hidden field', 'CBS_Panchpokhari Thangpal(Sheet1)_Sex_Ratio': 'hidden field', 'CBS_Panchpokhari Thangpal(Sheet1)_Literacy': 'hidden field', 'CBS_Panchpokhari Thangpal(Sheet1)_Mar_A_M': 'hidden field', 'CBS_Panchpokhari Thangpal(Sheet1)_Mar\_A_F': 'hidden field', 'CBS_Panchpokhari Thangpal(Sheet1)_Male': 'hidden field', 'CBS_Panchpokhari Thangpal(Sheet1)_Female': 'hidden field', 'CBS_Panchpokhari Thangpal(Sheet1)_Total': 'hidden field', });
lyr_MunicipalBoundary_9.set('fieldLabels', {'Province': 'no label', 'DCODE': 'no label', 'DISTRICT': 'no label', 'DAN': 'no label', 'DAS': 'no label', 'GaPa_NaPa': 'no label', 'Type_GN': 'no label', 'GN_CODE': 'no label', 'NEW_WARD_N': 'no label', 'DDGNWW': 'no label', 'CENTER': 'no label', 'STATE_CODE': 'no label', 'DDGN': 'no label', 'Area_SQKM': 'no label', 'Shape_Area': 'no label', 'CBS_Panchp': 'no label', 'CBS_Panc_1': 'no label', 'CBS_Panc_2': 'no label', 'CBS_Panc_3': 'no label', 'CBS_Panc_4': 'no label', 'CBS_Panc_5': 'no label', 'CBS_Panc_6': 'no label', });
lyr_MunicipalBoundary_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});