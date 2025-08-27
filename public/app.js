// Når ol er loaded (global fra UMD), kan vi bruge den direkte:
const map = new ol.Map({
  target: "map",
  layers: [
    new ol.layer.Tile({
      source: new ol.source.OSM()
    })
  ],
  view: new ol.View({
    center: ol.proj.fromLonLat([12.5683, 55.6761]), // København
    zoom: 11
  })
});

// (Valgfrit) Tilføj et ikon/markør i midten:
const marker = new ol.Feature({
  geometry: new ol.geom.Point(ol.proj.fromLonLat([12.5683, 55.6761])),
  name: "København"
});

const markerStyle = new ol.style.Style({
  image: new ol.style.Icon({
    anchor: [0.5, 1],
    src: "https://cdn.jsdelivr.net/npm/ol@latest/examples/data/icon.png"
  })
});
marker.setStyle(markerStyle);

const vectorLayer = new ol.layer.Vector({
  source: new ol.source.Vector({
    features: [marker]
  })
});
map.addLayer(vectorLayer);
