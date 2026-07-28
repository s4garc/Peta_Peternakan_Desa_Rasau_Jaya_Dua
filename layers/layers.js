ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32749").setExtent([317948.218255, 9967632.262559, 325817.365353, 9972540.525422]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_NamaDusun_1 = new ol.format.GeoJSON();
var features_NamaDusun_1 = format_NamaDusun_1.readFeatures(json_NamaDusun_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_NamaDusun_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NamaDusun_1.addFeatures(features_NamaDusun_1);
var lyr_NamaDusun_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NamaDusun_1, 
                style: style_NamaDusun_1,
                popuplayertitle: 'Nama Dusun',
                interactive: false,
    title: 'Nama Dusun<br />\
    <img src="styles/legend/NamaDusun_1_0.png" /> Dusun Banjar Laut<br />\
    <img src="styles/legend/NamaDusun_1_1.png" /> Dusun Banjar Rejo<br />\
    <img src="styles/legend/NamaDusun_1_2.png" /> Dusun Banjar Sari<br />\
    <img src="styles/legend/NamaDusun_1_3.png" /> Dusun Banjar Tengah<br />\
    <img src="styles/legend/NamaDusun_1_4.png" /> Dusun Tanjung Wangi<br />' });
var format_Jalan_2 = new ol.format.GeoJSON();
var features_Jalan_2 = format_Jalan_2.readFeatures(json_Jalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_Jalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jalan_2.addFeatures(features_Jalan_2);
var lyr_Jalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jalan_2, 
                style: style_Jalan_2,
                popuplayertitle: 'Jalan',
                interactive: false,
                title: '<img src="styles/legend/Jalan_2.png" /> Jalan'
            });
var format_BatasDesa_3 = new ol.format.GeoJSON();
var features_BatasDesa_3 = format_BatasDesa_3.readFeatures(json_BatasDesa_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_BatasDesa_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasDesa_3.addFeatures(features_BatasDesa_3);
var lyr_BatasDesa_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasDesa_3, 
                style: style_BatasDesa_3,
                popuplayertitle: 'Batas Desa',
                interactive: false,
                title: '<img src="styles/legend/BatasDesa_3.png" /> Batas Desa'
            });
var format_Peternakan_4 = new ol.format.GeoJSON();
var features_Peternakan_4 = format_Peternakan_4.readFeatures(json_Peternakan_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32749'});
var jsonSource_Peternakan_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Peternakan_4.addFeatures(features_Peternakan_4);
var lyr_Peternakan_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Peternakan_4, 
                style: style_Peternakan_4,
                popuplayertitle: 'Peternakan',
                interactive: true,
    title: 'Peternakan<br />\
    <img src="styles/legend/Peternakan_4_0.png" /> Ayam<br />\
    <img src="styles/legend/Peternakan_4_1.png" /> Kambing<br />\
    <img src="styles/legend/Peternakan_4_2.png" /> Sapi<br />\
    <img src="styles/legend/Peternakan_4_3.png" /> Gabungan<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_NamaDusun_1.setVisible(true);lyr_Jalan_2.setVisible(true);lyr_BatasDesa_3.setVisible(true);lyr_Peternakan_4.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_NamaDusun_1,lyr_Jalan_2,lyr_BatasDesa_3,lyr_Peternakan_4];
lyr_NamaDusun_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID_1': 'OBJECTID_1', 'FID_Batas_': 'FID_Batas_', 'OBJECTID': 'OBJECTID', 'Batas_Dusu': 'Batas_Dusu', 'SHAPE_Leng': 'SHAPE_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', 'Nama_Dusun': 'Nama_Dusun', });
lyr_Jalan_2.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Kode_Jalan': 'Kode_Jalan', 'Kode_Fix': 'Kode_Fix', 'Panjang Ru': 'Panjang Ru', });
lyr_BatasDesa_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'Batas_Dusu': 'Batas_Dusu', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_Peternakan_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'Nama Pemilik': 'Nama Pemilik', 'Dusun': 'Dusun', 'Alamat': 'Alamat', 'Jenis Ternak': 'Jenis Ternak', 'Jumlah Ternak': 'Jumlah Ternak', 'Foto Peternakan': 'Foto Peternakan', });
lyr_NamaDusun_1.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID_1': 'TextEdit', 'FID_Batas_': 'TextEdit', 'OBJECTID': 'TextEdit', 'Batas_Dusu': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'Shape_Le_1': 'TextEdit', 'Shape_Area': 'TextEdit', 'Nama_Dusun': 'TextEdit', });
lyr_Jalan_2.set('fieldImages', {'fid': 'TextEdit', 'id': 'TextEdit', 'Kode_Jalan': 'TextEdit', 'Kode_Fix': 'TextEdit', 'Panjang Ru': 'TextEdit', });
lyr_BatasDesa_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'TextEdit', 'Batas_Dusu': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_Peternakan_4.set('fieldImages', {'fid': 'Hidden', 'id': 'Hidden', 'Nama Pemilik': 'TextEdit', 'Dusun': 'TextEdit', 'Alamat': 'TextEdit', 'Jenis Ternak': 'TextEdit', 'Jumlah Ternak': 'TextEdit', 'Foto Peternakan': 'ExternalResource', });
lyr_NamaDusun_1.set('fieldLabels', {'fid': 'no label', 'OBJECTID_1': 'no label', 'FID_Batas_': 'no label', 'OBJECTID': 'no label', 'Batas_Dusu': 'no label', 'SHAPE_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', 'Nama_Dusun': 'no label', });
lyr_Jalan_2.set('fieldLabels', {'fid': 'no label', 'id': 'no label', 'Kode_Jalan': 'no label', 'Kode_Fix': 'no label', 'Panjang Ru': 'no label', });
lyr_BatasDesa_3.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'Batas_Dusu': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_Peternakan_4.set('fieldLabels', {'Nama Pemilik': 'inline label - visible with data', 'Dusun': 'inline label - visible with data', 'Alamat': 'inline label - visible with data', 'Jenis Ternak': 'inline label - visible with data', 'Jumlah Ternak': 'inline label - visible with data', 'Foto Peternakan': 'no label', });
lyr_Peternakan_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});