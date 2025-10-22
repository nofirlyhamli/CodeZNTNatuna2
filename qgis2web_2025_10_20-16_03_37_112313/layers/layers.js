var wms_layers = [];


        var lyr_ESRI_0 = new ol.layer.Tile({
            'title': 'ESRI',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/arcgis/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_ZonaLayerNatuna_1 = new ol.format.GeoJSON();
var features_ZonaLayerNatuna_1 = format_ZonaLayerNatuna_1.readFeatures(json_ZonaLayerNatuna_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonaLayerNatuna_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonaLayerNatuna_1.addFeatures(features_ZonaLayerNatuna_1);
var lyr_ZonaLayerNatuna_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonaLayerNatuna_1, 
                style: style_ZonaLayerNatuna_1,
                popuplayertitle: 'Zona Layer Natuna',
                interactive: true,
    title: 'Zona Layer Natuna<br />\
    <img src="styles/legend/ZonaLayerNatuna_1_0.png" /> 653 - 2270<br />\
    <img src="styles/legend/ZonaLayerNatuna_1_1.png" /> 2270 - 3962<br />\
    <img src="styles/legend/ZonaLayerNatuna_1_2.png" /> 3962 - 9661<br />\
    <img src="styles/legend/ZonaLayerNatuna_1_3.png" /> 9661 - 19033<br />\
    <img src="styles/legend/ZonaLayerNatuna_1_4.png" /> 19033 - 32628<br />\
    <img src="styles/legend/ZonaLayerNatuna_1_5.png" /> 32628 - 58248<br />\
    <img src="styles/legend/ZonaLayerNatuna_1_6.png" /> 58248 - 100900<br />\
    <img src="styles/legend/ZonaLayerNatuna_1_7.png" /> 100900 - 1384255<br />' });
var format_RanaiKota2022_2 = new ol.format.GeoJSON();
var features_RanaiKota2022_2 = format_RanaiKota2022_2.readFeatures(json_RanaiKota2022_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RanaiKota2022_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RanaiKota2022_2.addFeatures(features_RanaiKota2022_2);
var lyr_RanaiKota2022_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RanaiKota2022_2, 
                style: style_RanaiKota2022_2,
                popuplayertitle: 'Ranai Kota 2022',
                interactive: true,
    title: 'Ranai Kota 2022<br />\
    <img src="styles/legend/RanaiKota2022_2_0.png" /> 0 - 187615<br />\
    <img src="styles/legend/RanaiKota2022_2_1.png" /> 187615 - 322631<br />\
    <img src="styles/legend/RanaiKota2022_2_2.png" /> 322631 - 404700<br />\
    <img src="styles/legend/RanaiKota2022_2_3.png" /> 404700 - 475969<br />\
    <img src="styles/legend/RanaiKota2022_2_4.png" /> 475969 - 622589<br />\
    <img src="styles/legend/RanaiKota2022_2_5.png" /> 622589 - 800398<br />\
    <img src="styles/legend/RanaiKota2022_2_6.png" /> 800398 - 994345<br />\
    <img src="styles/legend/RanaiKota2022_2_7.png" /> 994345 - 1812808<br />' });
var format_BatuHitam2023_3 = new ol.format.GeoJSON();
var features_BatuHitam2023_3 = format_BatuHitam2023_3.readFeatures(json_BatuHitam2023_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatuHitam2023_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatuHitam2023_3.addFeatures(features_BatuHitam2023_3);
var lyr_BatuHitam2023_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatuHitam2023_3, 
                style: style_BatuHitam2023_3,
                popuplayertitle: 'Batu Hitam 2023',
                interactive: true,
    title: 'Batu Hitam 2023<br />\
    <img src="styles/legend/BatuHitam2023_3_0.png" /> 189600 - 239080<br />\
    <img src="styles/legend/BatuHitam2023_3_1.png" /> 239080 - 339773<br />\
    <img src="styles/legend/BatuHitam2023_3_2.png" /> 339773 - 373914<br />\
    <img src="styles/legend/BatuHitam2023_3_3.png" /> 373914 - 406775<br />\
    <img src="styles/legend/BatuHitam2023_3_4.png" /> 406775 - 447724<br />\
    <img src="styles/legend/BatuHitam2023_3_5.png" /> 447724 - 519080<br />\
    <img src="styles/legend/BatuHitam2023_3_6.png" /> 519080 - 651238<br />\
    <img src="styles/legend/BatuHitam2023_3_7.png" /> 651238 - 1307953<br />' });
var format_Bandarsyah2024_4 = new ol.format.GeoJSON();
var features_Bandarsyah2024_4 = format_Bandarsyah2024_4.readFeatures(json_Bandarsyah2024_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Bandarsyah2024_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Bandarsyah2024_4.addFeatures(features_Bandarsyah2024_4);
var lyr_Bandarsyah2024_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Bandarsyah2024_4, 
                style: style_Bandarsyah2024_4,
                popuplayertitle: 'Bandarsyah 2024',
                interactive: true,
    title: 'Bandarsyah 2024<br />\
    <img src="styles/legend/Bandarsyah2024_4_0.png" /> 9566 - 62256<br />\
    <img src="styles/legend/Bandarsyah2024_4_1.png" /> 62256 - 99267<br />\
    <img src="styles/legend/Bandarsyah2024_4_2.png" /> 99267 - 140859<br />\
    <img src="styles/legend/Bandarsyah2024_4_3.png" /> 140859 - 164661<br />\
    <img src="styles/legend/Bandarsyah2024_4_4.png" /> 164661 - 189946<br />\
    <img src="styles/legend/Bandarsyah2024_4_5.png" /> 189946 - 227855<br />\
    <img src="styles/legend/Bandarsyah2024_4_6.png" /> 227855 - 269716<br />\
    <img src="styles/legend/Bandarsyah2024_4_7.png" /> 269716 - 434974<br />' });
var format_RanaiDarat2025_5 = new ol.format.GeoJSON();
var features_RanaiDarat2025_5 = format_RanaiDarat2025_5.readFeatures(json_RanaiDarat2025_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RanaiDarat2025_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RanaiDarat2025_5.addFeatures(features_RanaiDarat2025_5);
var lyr_RanaiDarat2025_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RanaiDarat2025_5, 
                style: style_RanaiDarat2025_5,
                popuplayertitle: 'Ranai Darat 2025',
                interactive: true,
    title: 'Ranai Darat 2025<br />\
    <img src="styles/legend/RanaiDarat2025_5_0.png" /> 36732 - 72652<br />\
    <img src="styles/legend/RanaiDarat2025_5_1.png" /> 72652 - 94726<br />\
    <img src="styles/legend/RanaiDarat2025_5_2.png" /> 94726 - 124266<br />\
    <img src="styles/legend/RanaiDarat2025_5_3.png" /> 124266 - 171054<br />\
    <img src="styles/legend/RanaiDarat2025_5_4.png" /> 171054 - 199699<br />\
    <img src="styles/legend/RanaiDarat2025_5_5.png" /> 199699 - 235503<br />\
    <img src="styles/legend/RanaiDarat2025_5_6.png" /> 235503 - 279961<br />\
    <img src="styles/legend/RanaiDarat2025_5_7.png" /> 279961 - 831561<br />' });
var format_Jaringan_Jalan_6 = new ol.format.GeoJSON();
var features_Jaringan_Jalan_6 = format_Jaringan_Jalan_6.readFeatures(json_Jaringan_Jalan_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jaringan_Jalan_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jaringan_Jalan_6.addFeatures(features_Jaringan_Jalan_6);
var lyr_Jaringan_Jalan_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jaringan_Jalan_6, 
                style: style_Jaringan_Jalan_6,
                popuplayertitle: 'Jaringan_Jalan',
                interactive: true,
                title: '<img src="styles/legend/Jaringan_Jalan_6.png" /> Jaringan_Jalan'
            });

lyr_ESRI_0.setVisible(true);lyr_ZonaLayerNatuna_1.setVisible(true);lyr_RanaiKota2022_2.setVisible(true);lyr_BatuHitam2023_3.setVisible(true);lyr_Bandarsyah2024_4.setVisible(true);lyr_RanaiDarat2025_5.setVisible(true);lyr_Jaringan_Jalan_6.setVisible(true);
var layersList = [lyr_ESRI_0,lyr_ZonaLayerNatuna_1,lyr_RanaiKota2022_2,lyr_BatuHitam2023_3,lyr_Bandarsyah2024_4,lyr_RanaiDarat2025_5,lyr_Jaringan_Jalan_6];
lyr_ZonaLayerNatuna_1.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'ID': 'ID', 'NOZONE': 'NOZONE', 'COUNT_': 'COUNT_', 'SUM_': 'SUM_', 'MEAN': 'MEAN', 'MAX_': 'MAX_', 'MIN_': 'MIN_', 'RANGE': 'RANGE', 'VARIANCE': 'VARIANCE', 'STDDEV': 'STDDEV', 'PSTDDEV': 'PSTDDEV', 'RPBULAT': 'RPBULAT', 'JENIS_ZONA': 'JENIS_ZONA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'MEAN_LAMA': 'MEAN_LAMA', 'NILAI_BARU': 'NILAI_BARU', 'Luas_Ha': 'Luas_Ha', });
lyr_RanaiKota2022_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'JENIS_ZONA': 'JENIS_ZONA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'PSTDDEV': 'PSTDDEV', 'STDDEV': 'STDDEV', 'MEAN': 'MEAN', 'COUNT_': 'COUNT_', 'MIN_': 'MIN_', 'MAX_': 'MAX_', 'NOZONE': 'NOZONE', 'RPBULAT': 'RPBULAT', 'SUM_Nilai': 'SUM_Nilai', 'RANGE_Nila': 'RANGE_Nila', 'Luas_Hekta': 'Luas_Hekta', });
lyr_BatuHitam2023_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'JENIS_ZONA': 'JENIS_ZONA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'PSTDDEV': 'PSTDDEV', 'STDDEV': 'STDDEV', 'MEAN': 'MEAN', 'COUNT_': 'COUNT_', 'MIN_': 'MIN_', 'MAX_': 'MAX_', 'NOZONE': 'NOZONE', 'RPBULAT': 'RPBULAT', 'SUM_Nilai': 'SUM_Nilai', 'RANGE_Nila': 'RANGE_Nila', });
lyr_Bandarsyah2024_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'JENIS_ZONA': 'JENIS_ZONA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'PSTDDEV': 'PSTDDEV', 'STDDEV': 'STDDEV', 'MEAN': 'MEAN', 'COUNT_': 'COUNT_', 'MIN_': 'MIN_', 'MAX_': 'MAX_', 'NOZONE': 'NOZONE', 'RPBULAT': 'RPBULAT', 'SUM_Nilai': 'SUM_Nilai', 'RANGE_Nila': 'RANGE_Nila', });
lyr_RanaiDarat2025_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'Id': 'Id', 'JENIS_ZONA': 'JENIS_ZONA', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', 'PSTDDEV': 'PSTDDEV', 'STDDEV': 'STDDEV', 'MEAN': 'MEAN', 'COUNT_': 'COUNT_', 'MIN_': 'MIN_', 'MAX_': 'MAX_', 'NOZONE': 'NOZONE', 'RPBULAT': 'RPBULAT', 'SUM_Nilai': 'SUM_Nilai', 'RANGE_Nila': 'RANGE_Nila', });
lyr_Jaringan_Jalan_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SBDATA': 'SBDATA', 'NAMA_JALAN': 'NAMA_JALAN', 'RUAS_JALAN': 'RUAS_JALAN', 'KELAS_JALA': 'KELAS_JALA', 'FUNGSI_JAL': 'FUNGSI_JAL', 'PANJANG': 'PANJANG', 'PJG_KM': 'PJG_KM', });
lyr_ZonaLayerNatuna_1.set('fieldImages', {'OBJECTID': 'TextEdit', 'ID': 'TextEdit', 'NOZONE': 'TextEdit', 'COUNT_': 'TextEdit', 'SUM_': 'TextEdit', 'MEAN': 'TextEdit', 'MAX_': 'TextEdit', 'MIN_': 'TextEdit', 'RANGE': 'TextEdit', 'VARIANCE': 'TextEdit', 'STDDEV': 'TextEdit', 'PSTDDEV': 'TextEdit', 'RPBULAT': 'TextEdit', 'JENIS_ZONA': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'MEAN_LAMA': 'TextEdit', 'NILAI_BARU': 'TextEdit', 'Luas_Ha': 'TextEdit', });
lyr_RanaiKota2022_2.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'JENIS_ZONA': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'PSTDDEV': 'TextEdit', 'STDDEV': 'TextEdit', 'MEAN': 'TextEdit', 'COUNT_': 'TextEdit', 'MIN_': 'TextEdit', 'MAX_': 'TextEdit', 'NOZONE': 'TextEdit', 'RPBULAT': 'TextEdit', 'SUM_Nilai': 'TextEdit', 'RANGE_Nila': 'TextEdit', 'Luas_Hekta': 'TextEdit', });
lyr_BatuHitam2023_3.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'JENIS_ZONA': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'PSTDDEV': 'TextEdit', 'STDDEV': 'TextEdit', 'MEAN': 'TextEdit', 'COUNT_': 'TextEdit', 'MIN_': 'TextEdit', 'MAX_': 'TextEdit', 'NOZONE': 'TextEdit', 'RPBULAT': 'TextEdit', 'SUM_Nilai': 'TextEdit', 'RANGE_Nila': 'TextEdit', });
lyr_Bandarsyah2024_4.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'JENIS_ZONA': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'PSTDDEV': 'TextEdit', 'STDDEV': 'TextEdit', 'MEAN': 'TextEdit', 'COUNT_': 'TextEdit', 'MIN_': 'TextEdit', 'MAX_': 'TextEdit', 'NOZONE': 'TextEdit', 'RPBULAT': 'TextEdit', 'SUM_Nilai': 'TextEdit', 'RANGE_Nila': 'TextEdit', });
lyr_RanaiDarat2025_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'Id': 'TextEdit', 'JENIS_ZONA': 'Range', 'Shape_Leng': 'TextEdit', 'Shape_Area': 'TextEdit', 'PSTDDEV': 'TextEdit', 'STDDEV': 'TextEdit', 'MEAN': 'TextEdit', 'COUNT_': 'TextEdit', 'MIN_': 'TextEdit', 'MAX_': 'TextEdit', 'NOZONE': 'TextEdit', 'RPBULAT': 'TextEdit', 'SUM_Nilai': 'TextEdit', 'RANGE_Nila': 'TextEdit', });
lyr_Jaringan_Jalan_6.set('fieldImages', {'OBJECTID': 'TextEdit', 'SBDATA': 'TextEdit', 'NAMA_JALAN': 'TextEdit', 'RUAS_JALAN': 'TextEdit', 'KELAS_JALA': 'TextEdit', 'FUNGSI_JAL': 'TextEdit', 'PANJANG': 'TextEdit', 'PJG_KM': 'TextEdit', });
lyr_ZonaLayerNatuna_1.set('fieldLabels', {'OBJECTID': 'no label', 'ID': 'no label', 'NOZONE': 'inline label - always visible', 'COUNT_': 'no label', 'SUM_': 'no label', 'MEAN': 'no label', 'MAX_': 'no label', 'MIN_': 'no label', 'RANGE': 'no label', 'VARIANCE': 'no label', 'STDDEV': 'no label', 'PSTDDEV': 'no label', 'RPBULAT': 'inline label - always visible', 'JENIS_ZONA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'MEAN_LAMA': 'no label', 'NILAI_BARU': 'no label', 'Luas_Ha': 'no label', });
lyr_RanaiKota2022_2.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'JENIS_ZONA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'PSTDDEV': 'no label', 'STDDEV': 'no label', 'MEAN': 'no label', 'COUNT_': 'no label', 'MIN_': 'no label', 'MAX_': 'no label', 'NOZONE': 'inline label - always visible', 'RPBULAT': 'inline label - always visible', 'SUM_Nilai': 'no label', 'RANGE_Nila': 'no label', 'Luas_Hekta': 'no label', });
lyr_BatuHitam2023_3.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'JENIS_ZONA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'PSTDDEV': 'no label', 'STDDEV': 'no label', 'MEAN': 'no label', 'COUNT_': 'no label', 'MIN_': 'no label', 'MAX_': 'no label', 'NOZONE': 'inline label - always visible', 'RPBULAT': 'inline label - always visible', 'SUM_Nilai': 'no label', 'RANGE_Nila': 'no label', });
lyr_Bandarsyah2024_4.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'JENIS_ZONA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'PSTDDEV': 'no label', 'STDDEV': 'no label', 'MEAN': 'no label', 'COUNT_': 'no label', 'MIN_': 'no label', 'MAX_': 'no label', 'NOZONE': 'inline label - always visible', 'RPBULAT': 'inline label - always visible', 'SUM_Nilai': 'no label', 'RANGE_Nila': 'no label', });
lyr_RanaiDarat2025_5.set('fieldLabels', {'OBJECTID': 'no label', 'Id': 'no label', 'JENIS_ZONA': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', 'PSTDDEV': 'no label', 'STDDEV': 'no label', 'MEAN': 'no label', 'COUNT_': 'no label', 'MIN_': 'no label', 'MAX_': 'no label', 'NOZONE': 'inline label - always visible', 'RPBULAT': 'inline label - always visible', 'SUM_Nilai': 'no label', 'RANGE_Nila': 'no label', });
lyr_Jaringan_Jalan_6.set('fieldLabels', {'OBJECTID': 'no label', 'SBDATA': 'no label', 'NAMA_JALAN': 'no label', 'RUAS_JALAN': 'no label', 'KELAS_JALA': 'no label', 'FUNGSI_JAL': 'no label', 'PANJANG': 'no label', 'PJG_KM': 'no label', });
lyr_Jaringan_Jalan_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});