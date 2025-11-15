var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_departamento_1 = new ol.format.GeoJSON();
var features_departamento_1 = format_departamento_1.readFeatures(json_departamento_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_departamento_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_departamento_1.addFeatures(features_departamento_1);
var lyr_departamento_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_departamento_1, 
                style: style_departamento_1,
                popuplayertitle: 'departamento',
                interactive: true,
                title: '<img src="styles/legend/departamento_1.png" /> departamento'
            });
var format_Provincia_2 = new ol.format.GeoJSON();
var features_Provincia_2 = format_Provincia_2.readFeatures(json_Provincia_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Provincia_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provincia_2.addFeatures(features_Provincia_2);
var lyr_Provincia_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provincia_2, 
                style: style_Provincia_2,
                popuplayertitle: 'Provincia',
                interactive: true,
    title: 'Provincia<br />\
    <img src="styles/legend/Provincia_2_0.png" /> BAGUA<br />\
    <img src="styles/legend/Provincia_2_1.png" /> BONGARA<br />\
    <img src="styles/legend/Provincia_2_2.png" /> CHACHAPOYAS<br />\
    <img src="styles/legend/Provincia_2_3.png" /> CONDORCANQUI<br />\
    <img src="styles/legend/Provincia_2_4.png" /> LUYA<br />\
    <img src="styles/legend/Provincia_2_5.png" /> RODRIGUEZ DE MENDOZA<br />\
    <img src="styles/legend/Provincia_2_6.png" /> UTCUBAMBA<br />' });
var format_listado_iieelistado_iiee_3 = new ol.format.GeoJSON();
var features_listado_iieelistado_iiee_3 = format_listado_iieelistado_iiee_3.readFeatures(json_listado_iieelistado_iiee_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_listado_iieelistado_iiee_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_listado_iieelistado_iiee_3.addFeatures(features_listado_iieelistado_iiee_3);
var lyr_listado_iieelistado_iiee_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_listado_iieelistado_iiee_3, 
                style: style_listado_iieelistado_iiee_3,
                popuplayertitle: 'listado_iiee-listado_iiee',
                interactive: true,
    title: 'listado_iiee-listado_iiee<br />\
    <img src="styles/legend/listado_iieelistado_iiee_3_0.png" /> <br />' });
var format_vias_amazonas_4 = new ol.format.GeoJSON();
var features_vias_amazonas_4 = format_vias_amazonas_4.readFeatures(json_vias_amazonas_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_vias_amazonas_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_vias_amazonas_4.addFeatures(features_vias_amazonas_4);
var lyr_vias_amazonas_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_vias_amazonas_4, 
                style: style_vias_amazonas_4,
                popuplayertitle: 'vias_amazonas',
                interactive: true,
    title: 'vias_amazonas<br />\
    <img src="styles/legend/vias_amazonas_4_0.png" /> Afirmado<br />\
    <img src="styles/legend/vias_amazonas_4_1.png" /> Pavimento Asfaltico<br />\
    <img src="styles/legend/vias_amazonas_4_2.png" /> Pavimento de Concreto<br />\
    <img src="styles/legend/vias_amazonas_4_3.png" /> Proyectado<br />\
    <img src="styles/legend/vias_amazonas_4_4.png" /> Sin Afirmar<br />\
    <img src="styles/legend/vias_amazonas_4_5.png" /> Trocha Carrozable<br />' });
var format_rios_quebradas_amazonas_5 = new ol.format.GeoJSON();
var features_rios_quebradas_amazonas_5 = format_rios_quebradas_amazonas_5.readFeatures(json_rios_quebradas_amazonas_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rios_quebradas_amazonas_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rios_quebradas_amazonas_5.addFeatures(features_rios_quebradas_amazonas_5);
var lyr_rios_quebradas_amazonas_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rios_quebradas_amazonas_5, 
                style: style_rios_quebradas_amazonas_5,
                popuplayertitle: 'rios_quebradas_amazonas',
                interactive: true,
    title: 'rios_quebradas_amazonas<br />\
    <img src="styles/legend/rios_quebradas_amazonas_5_0.png" /> Quebrada Húmeda<br />\
    <img src="styles/legend/rios_quebradas_amazonas_5_1.png" /> Río Principal<br />\
    <img src="styles/legend/rios_quebradas_amazonas_5_2.png" /> Río Secundario<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_departamento_1.setVisible(true);lyr_Provincia_2.setVisible(true);lyr_listado_iieelistado_iiee_3.setVisible(true);lyr_vias_amazonas_4.setVisible(true);lyr_rios_quebradas_amazonas_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_departamento_1,lyr_Provincia_2,lyr_listado_iieelistado_iiee_3,lyr_vias_amazonas_4,lyr_rios_quebradas_amazonas_5];
lyr_departamento_1.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_Provincia_2.set('fieldAliases', {'COUNT': 'COUNT', 'FIRST_IDPR': 'ID', 'NOMBPROV': 'Nombre de la provincia', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'Área en ha', 'web': 'Información del gobierno provincial', 'imagen': 'Imagen turística', });
lyr_listado_iieelistado_iiee_3.set('fieldAliases', {'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_vias_amazonas_4.set('fieldAliases', {'fid': 'fid', 'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_rios_quebradas_amazonas_5.set('fieldAliases', {'fid': 'fid', 'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_departamento_1.set('fieldImages', {'fid': '', 'NOMBDEP': '', 'COUNT': '', 'FIRST_IDDP': '', 'HECTARES': '', });
lyr_Provincia_2.set('fieldImages', {'COUNT': 'Hidden', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'Hidden', 'LAST_DCTO': 'Hidden', 'LAST_LEY': 'Hidden', 'FIRST_FECH': 'Hidden', 'LAST_FECHA': 'Hidden', 'MIN_SHAPE_': 'Hidden', 'ha': 'TextEdit', 'web': 'TextEdit', 'imagen': 'ExternalResource', });
lyr_listado_iieelistado_iiee_3.set('fieldImages', {'Código Modular': '', 'Anexo': '', 'Nombre de SS.EE.': '', 'Ubigeo': '', 'Departamento': '', 'Provincia': '', 'Distrito': '', 'Código DRE/UGEL': '', 'DRE / UGEL': '', 'Centro Poblado': '', 'Código Centro Poblado': '', 'Código Local': '', 'Dirección': '', 'Nivel / Modalidad': '', 'Gestion / Dependencia': '', 'Altitud': '', 'Fuente de coordenadas': '', });
lyr_vias_amazonas_4.set('fieldImages', {'fid': 'TextEdit', 'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'TextEdit', 'TRAY_DS12': 'TextEdit', 'TRAY_DS11': 'TextEdit', 'UBIGEO': 'TextEdit', 'DEP': 'TextEdit', 'PROV': 'TextEdit', 'COD_DEP': 'TextEdit', 'COD_PROV': 'TextEdit', 'LONG_KM': 'TextEdit', 'OBS': 'TextEdit', 'SENTIDO': 'TextEdit', 'BASE': 'TextEdit', 'DATA': 'TextEdit', 'FECHA_ACTU': 'TextEdit', 'FUENTE': 'TextEdit', 'COD_RODADU': 'TextEdit', 'NOMBDIST': 'TextEdit', 'CAPITAL': 'TextEdit', });
lyr_rios_quebradas_amazonas_5.set('fieldImages', {'fid': 'TextEdit', 'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'TextEdit', 'Nombre': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_departamento_1.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_Provincia_2.set('fieldLabels', {'FIRST_IDPR': 'inline label - always visible', 'NOMBPROV': 'inline label - always visible', 'ha': 'inline label - always visible', 'web': 'inline label - always visible', 'imagen': 'inline label - always visible', });
lyr_listado_iieelistado_iiee_3.set('fieldLabels', {'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_vias_amazonas_4.set('fieldLabels', {'fid': 'no label', 'RODADURA': 'no label', 'COD_DS11': 'no label', 'COD_DS12': 'no label', 'TRAY_DS12': 'no label', 'TRAY_DS11': 'no label', 'UBIGEO': 'no label', 'DEP': 'no label', 'PROV': 'no label', 'COD_DEP': 'no label', 'COD_PROV': 'no label', 'LONG_KM': 'no label', 'OBS': 'no label', 'SENTIDO': 'no label', 'BASE': 'no label', 'DATA': 'no label', 'FECHA_ACTU': 'no label', 'FUENTE': 'no label', 'COD_RODADU': 'no label', 'NOMBDIST': 'no label', 'CAPITAL': 'no label', });
lyr_rios_quebradas_amazonas_5.set('fieldLabels', {'fid': 'no label', 'Rasgo_Prin': 'no label', 'Rasgo_Secu': 'no label', 'Nombre': 'no label', 'Longitud': 'no label', });
lyr_rios_quebradas_amazonas_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});