ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32718").setExtent([-2711017.646538, 5547399.141594, 3982379.180030, 9947810.520645]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Departamento_1 = new ol.format.GeoJSON();
var features_Departamento_1 = format_Departamento_1.readFeatures(json_Departamento_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_Departamento_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_1.addFeatures(features_Departamento_1);
var lyr_Departamento_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_1, 
                style: style_Departamento_1,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_1.png" /> Departamento'
            });
var format_CARRETERAS_2 = new ol.format.GeoJSON();
var features_CARRETERAS_2 = format_CARRETERAS_2.readFeatures(json_CARRETERAS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_CARRETERAS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CARRETERAS_2.addFeatures(features_CARRETERAS_2);
var lyr_CARRETERAS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CARRETERAS_2, 
                style: style_CARRETERAS_2,
                popuplayertitle: 'CARRETERAS',
                interactive: true,
                title: '<img src="styles/legend/CARRETERAS_2.png" /> CARRETERAS'
            });
var format_CENTROSEDUCATIVOS_3 = new ol.format.GeoJSON();
var features_CENTROSEDUCATIVOS_3 = format_CENTROSEDUCATIVOS_3.readFeatures(json_CENTROSEDUCATIVOS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_CENTROSEDUCATIVOS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CENTROSEDUCATIVOS_3.addFeatures(features_CENTROSEDUCATIVOS_3);
var lyr_CENTROSEDUCATIVOS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CENTROSEDUCATIVOS_3, 
                style: style_CENTROSEDUCATIVOS_3,
                popuplayertitle: 'CENTROS EDUCATIVOS',
                interactive: true,
                title: '<img src="styles/legend/CENTROSEDUCATIVOS_3.png" /> CENTROS EDUCATIVOS'
            });
var format_RIOS_4 = new ol.format.GeoJSON();
var features_RIOS_4 = format_RIOS_4.readFeatures(json_RIOS_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_RIOS_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RIOS_4.addFeatures(features_RIOS_4);
var lyr_RIOS_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RIOS_4, 
                style: style_RIOS_4,
                popuplayertitle: 'RIOS',
                interactive: true,
                title: '<img src="styles/legend/RIOS_4.png" /> RIOS'
            });
var format_PROVINCIA_MOQUEGUA_5 = new ol.format.GeoJSON();
var features_PROVINCIA_MOQUEGUA_5 = format_PROVINCIA_MOQUEGUA_5.readFeatures(json_PROVINCIA_MOQUEGUA_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32718'});
var jsonSource_PROVINCIA_MOQUEGUA_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROVINCIA_MOQUEGUA_5.addFeatures(features_PROVINCIA_MOQUEGUA_5);
var lyr_PROVINCIA_MOQUEGUA_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROVINCIA_MOQUEGUA_5, 
                style: style_PROVINCIA_MOQUEGUA_5,
                popuplayertitle: 'PROVINCIA_MOQUEGUA',
                interactive: true,
                title: '<img src="styles/legend/PROVINCIA_MOQUEGUA_5.png" /> PROVINCIA_MOQUEGUA'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Departamento_1.setVisible(true);lyr_CARRETERAS_2.setVisible(true);lyr_CENTROSEDUCATIVOS_3.setVisible(true);lyr_RIOS_4.setVisible(true);lyr_PROVINCIA_MOQUEGUA_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Departamento_1,lyr_CARRETERAS_2,lyr_CENTROSEDUCATIVOS_3,lyr_RIOS_4,lyr_PROVINCIA_MOQUEGUA_5];
lyr_Departamento_1.set('fieldAliases', {'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_CARRETERAS_2.set('fieldAliases', {'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_CENTROSEDUCATIVOS_3.set('fieldAliases', {'CODLOCAL': 'CODLOCAL', 'NOMCPSIG': 'NOMCPSIG', 'FUENTE_LOC': 'FUENTE_LOC', 'FTE_LOCD': 'FTE_LOCD', 'X_LONGITUD': 'X_LONGITUD', 'Y_LATITUD': 'Y_LATITUD', 'CORD_YX': 'CORD_YX', 'NALT_LOCAL': 'NALT_LOCAL', 'CEN_EDU_L': 'CEN_EDU_L', 'CODCPSIG': 'CODCPSIG', });
lyr_RIOS_4.set('fieldAliases', {'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', });
lyr_PROVINCIA_MOQUEGUA_5.set('fieldAliases', {'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'HIPER_VIDEO': 'HIPER_VIDEO', 'HIPER_IMAGEN': 'HIPER_IMAGEN', 'HIPER_WIKIPEDIA': 'HIPER_WIKIPEDIA', });
lyr_Departamento_1.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_CARRETERAS_2.set('fieldImages', {'RODADURA': '', 'COD_DS11': '', 'COD_DS12': '', 'TRAY_DS12': '', 'TRAY_DS11': '', 'UBIGEO': '', 'DEP': '', 'PROV': '', 'COD_DEP': '', 'COD_PROV': '', 'LONG_KM': '', 'OBS': '', 'SENTIDO': '', 'BASE': '', 'DATA': '', 'FECHA_ACTU': '', 'FUENTE': '', 'COD_RODADU': '', 'NOMBDIST': '', 'CAPITAL': '', });
lyr_CENTROSEDUCATIVOS_3.set('fieldImages', {'CODLOCAL': '', 'NOMCPSIG': '', 'FUENTE_LOC': '', 'FTE_LOCD': '', 'X_LONGITUD': '', 'Y_LATITUD': '', 'CORD_YX': '', 'NALT_LOCAL': '', 'CEN_EDU_L': '', 'CODCPSIG': '', });
lyr_RIOS_4.set('fieldImages', {'COD_DS11': '', 'COD_DS12': '', 'TRAY_DS12': '', 'TRAY_DS11': '', 'UBIGEO': '', 'DEP': '', 'PROV': '', 'COD_DEP': '', 'COD_PROV': '', 'LONG_KM': '', 'OBS': '', });
lyr_PROVINCIA_MOQUEGUA_5.set('fieldImages', {'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'HIPER_VIDEO': 'ExternalResource', 'HIPER_IMAGEN': 'ExternalResource', 'HIPER_WIKIPEDIA': 'ExternalResource', });
lyr_Departamento_1.set('fieldLabels', {'NOMBDEP': 'inline label - always visible', 'COUNT': 'inline label - always visible', 'FIRST_IDDP': 'inline label - always visible', 'HECTARES': 'inline label - always visible', });
lyr_CARRETERAS_2.set('fieldLabels', {'RODADURA': 'inline label - always visible', 'COD_DS11': 'inline label - always visible', 'COD_DS12': 'inline label - always visible', 'TRAY_DS12': 'inline label - always visible', 'TRAY_DS11': 'inline label - always visible', 'UBIGEO': 'inline label - always visible', 'DEP': 'inline label - always visible', 'PROV': 'inline label - always visible', 'COD_DEP': 'inline label - always visible', 'COD_PROV': 'inline label - always visible', 'LONG_KM': 'inline label - always visible', 'OBS': 'inline label - always visible', 'SENTIDO': 'inline label - always visible', 'BASE': 'inline label - always visible', 'DATA': 'inline label - always visible', 'FECHA_ACTU': 'inline label - always visible', 'FUENTE': 'inline label - always visible', 'COD_RODADU': 'inline label - always visible', 'NOMBDIST': 'inline label - always visible', 'CAPITAL': 'inline label - always visible', });
lyr_CENTROSEDUCATIVOS_3.set('fieldLabels', {'CODLOCAL': 'inline label - always visible', 'NOMCPSIG': 'inline label - always visible', 'FUENTE_LOC': 'inline label - always visible', 'FTE_LOCD': 'inline label - always visible', 'X_LONGITUD': 'inline label - always visible', 'Y_LATITUD': 'inline label - always visible', 'CORD_YX': 'inline label - always visible', 'NALT_LOCAL': 'inline label - always visible', 'CEN_EDU_L': 'inline label - always visible', 'CODCPSIG': 'inline label - always visible', });
lyr_RIOS_4.set('fieldLabels', {'COD_DS11': 'inline label - always visible', 'COD_DS12': 'inline label - always visible', 'TRAY_DS12': 'inline label - always visible', 'TRAY_DS11': 'inline label - always visible', 'UBIGEO': 'inline label - always visible', 'DEP': 'inline label - always visible', 'PROV': 'inline label - always visible', 'COD_DEP': 'inline label - always visible', 'COD_PROV': 'inline label - always visible', 'LONG_KM': 'inline label - always visible', 'OBS': 'inline label - always visible', });
lyr_PROVINCIA_MOQUEGUA_5.set('fieldLabels', {'COUNT': 'inline label - always visible', 'FIRST_IDPR': 'inline label - always visible', 'NOMBPROV': 'inline label - always visible', 'FIRST_NOMB': 'inline label - always visible', 'LAST_DCTO': 'inline label - always visible', 'LAST_LEY': 'inline label - always visible', 'FIRST_FECH': 'inline label - always visible', 'LAST_FECHA': 'inline label - always visible', 'MIN_SHAPE_': 'inline label - always visible', 'ha': 'inline label - always visible', 'HIPER_VIDEO': 'inline label - always visible', 'HIPER_IMAGEN': 'inline label - always visible', 'HIPER_WIKIPEDIA': 'inline label - always visible', });
lyr_PROVINCIA_MOQUEGUA_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});