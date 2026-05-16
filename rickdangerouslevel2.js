(function(name,data){
 if(typeof onTileMapLoaded === 'undefined') {
  if(typeof TileMaps === 'undefined') TileMaps = {};
  TileMaps[name] = data;
 } else {
  onTileMapLoaded(name,data);
 }
 if(typeof module === 'object' && module && module.exports) {
  module.exports = data;
 }})("rickdangerouslevel2",
{ "compressionlevel":-1,
 "height":10,
 "infinite":false,
 "layers":[
        {
         "data":[0, 181, 181, 181, 181, 181, 181, 181, 181, 181, 181, 181, 181, 181, 0,
            0, 181, 181, 181, 181, 181, 181, 181, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 181, 181, 0, 0, 0, 0, 181, 181, 181, 181, 0, 0, 0,
            0, 0, 181, 0, 181, 181, 181, 181, 181, 181, 181, 181, 0, 0, 0,
            0, 0, 29, 29, 181, 181, 181, 181, 181, 181, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 181, 181, 0, 0, 0, 0, 0,
            0, 181, 181, 181, 181, 181, 181, 181, 181, 0, 0, 0, 0, 0, 0,
            225, 181, 181, 181, 0, 0, 0, 0, 0, 181, 181, 181, 181, 181, 0,
            0, 0, 181, 181, 181, 181, 181, 181, 181, 181, 181, 181, 181, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
         "height":10,
         "id":1,
         "name":"Pozadina",
         "opacity":1,
         "type":"tilelayer",
         "visible":true,
         "width":15,
         "x":0,
         "y":0
        }, 
        {
         "data":[185, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 216,
            209, 0, 0, 0, 0, 0, 0, 0, 214, 214, 214, 214, 214, 215, 216,
            153, 33, 0, 0, 44, 44, 44, 44, 0, 0, 0, 0, 197, 197, 216,
            153, 33, 0, 44, 0, 0, 0, 0, 0, 0, 0, 0, 197, 197, 216,
            193, 33, 0, 0, 0, 0, 0, 0, 0, 0, 197, 197, 197, 197, 216,
            209, 33, 44, 44, 44, 44, 44, 44, 0, 0, 214, 214, 214, 214, 216,
            217, 0, 0, 0, 0, 0, 0, 0, 0, 214, 214, 214, 214, 214, 216,
            0, 0, 0, 0, 44, 44, 44, 44, 44, 0, 0, 0, 0, 0, 232,
            233, 234, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 239, 240,
            241, 242, 243, 243, 243, 245, 245, 245, 245, 245, 245, 245, 245, 247, 248],
         "height":10,
         "id":3,
         "name":"Platforma",
         "opacity":1,
         "type":"tilelayer",
         "visible":true,
         "width":15,
         "x":0,
         "y":0
        }, 
        {
         "draworder":"topdown",
         "id":4,
         "name":"items",
         "objects":[
                {
                 "class":"",
                 "gid":262,
                 "height":32,
                 "id":5,
                 "name":"maska1",
                 "rotation":0,
                 "visible":true,
                 "width":32,
                 "x":418,
                 "y":229.334
                }, 
                {
                 "class":"",
                 "gid":262,
                 "height":32,
                 "id":6,
                 "name":"maska2",
                 "rotation":0,
                 "visible":true,
                 "width":32,
                 "x":354.667,
                 "y":99.9997
                }, 
                {
                 "class":"",
                 "gid":253,
                 "height":23.3333,
                 "id":7,
                 "name":"eksploziv",
                 "rotation":0,
                 "visible":true,
                 "width":26,
                 "x":220.667,
                 "y":66.6666
                }, 
                {
                 "class":"",
                 "gid":310,
                 "height":32,
                 "id":8,
                 "name":"dragulj",
                 "rotation":0,
                 "visible":true,
                 "width":32,
                 "x":426,
                 "y":5.3333
                }, 
                {
                 "class":"",
                 "gid":309,
                 "height":32,
                 "id":9,
                 "name":"spike7",
                 "rotation":0,
                 "visible":true,
                 "width":32,
                 "x":62,
                 "y":265.333
                }, 
                {
                 "class":"",
                 "gid":309,
                 "height":32,
                 "id":10,
                 "name":"spike8",
                 "rotation":0,
                 "visible":true,
                 "width":32,
                 "x":82,
                 "y":264.667
                }, 
                {
                 "class":"",
                 "gid":309,
                 "height":32,
                 "id":11,
                 "name":"spike9",
                 "rotation":0,
                 "visible":true,
                 "width":32,
                 "x":34.6667,
                 "y":40
                }, 
                {
                 "class":"",
                 "gid":309,
                 "height":32,
                 "id":12,
                 "name":"spike10",
                 "rotation":0,
                 "visible":true,
                 "width":32,
                 "x":54,
                 "y":39.3334
                }],
         "opacity":1,
         "properties":[
                {
                 "name":"class",
                 "type":"string",
                 "value":"items"
                }],
         "type":"objectgroup",
         "visible":true,
         "x":0,
         "y":0
        }, 
        {
         "data":[316, 317, 318, 319, 320, 321, 324, 328, 329, 330, 331, 332, 336, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
         "height":10,
         "id":5,
         "name":"rick2",
         "opacity":1,
         "properties":[
                {
                 "name":"class",
                 "type":"string",
                 "value":"rick2"
                }],
         "type":"tilelayer",
         "visible":true,
         "width":15,
         "x":0,
         "y":0
        }, 
        {
         "data":[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            266, 267, 268, 269, 270, 271, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
         "height":10,
         "id":9,
         "name":"goolu7",
         "opacity":1,
         "properties":[
                {
                 "name":"class",
                 "type":"string",
                 "value":"goolu7"
                }],
         "type":"tilelayer",
         "visible":true,
         "width":15,
         "x":0,
         "y":0
        }, 
        {
         "data":[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            266, 267, 268, 269, 270, 271, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
         "height":10,
         "id":8,
         "name":"goolu6",
         "opacity":1,
         "properties":[
                {
                 "name":"class",
                 "type":"string",
                 "value":"goolu6"
                }],
         "type":"tilelayer",
         "visible":true,
         "width":15,
         "x":0,
         "y":0
        }, 
        {
         "data":[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            266, 267, 268, 269, 270, 271, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
         "height":10,
         "id":7,
         "name":"goolu5",
         "opacity":1,
         "properties":[
                {
                 "name":"class",
                 "type":"string",
                 "value":"goolu5"
                }],
         "type":"tilelayer",
         "visible":true,
         "width":15,
         "x":0,
         "y":0
        }, 
        {
         "data":[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            266, 267, 268, 269, 270, 271, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
            0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
         "height":10,
         "id":6,
         "name":"goolu4",
         "opacity":1,
         "properties":[
                {
                 "name":"class",
                 "type":"string",
                 "value":"goolu4"
                }],
         "type":"tilelayer",
         "visible":true,
         "width":15,
         "x":0,
         "y":0
        }],
 "nextlayerid":10,
 "nextobjectid":13,
 "orientation":"orthogonal",
 "renderorder":"right-down",
 "tiledversion":"1.9.2",
 "tileheight":32,
 "tilesets":[
        {
         "columns":8,
         "firstgid":1,
         "image":"maps\/Platforma2\/mapa2.png",
         "imageheight":1022,
         "imagewidth":256,
         "margin":0,
         "name":"mapa2",
         "spacing":0,
         "tilecount":248,
         "tileheight":32,
         "tilewidth":32,
         "transparentcolor":"#ff00ff"
        }, 
        {
         "columns":0,
         "firstgid":249,
         "grid":
            {
             "height":1,
             "orientation":"orthogonal",
             "width":1
            },
         "margin":0,
         "name":"items",
         "spacing":0,
         "tilecount":1,
         "tileheight":20,
         "tiles":[
                {
                 "id":1,
                 "image":"maps\/Platforma2\/Tilesetovi\/spikes_up.png",
                 "imageheight":20,
                 "imagewidth":40
                }],
         "tilewidth":40
        }, 
        {
         "columns":8,
         "firstgid":251,
         "image":"maps\/Platforma2\/goolu.png",
         "imageheight":130,
         "imagewidth":262,
         "margin":0,
         "name":"goolu",
         "spacing":0,
         "tilecount":32,
         "tileheight":32,
         "tilewidth":32,
         "transparentcolor":"#ff00ff"
        }, 
        {
         "columns":8,
         "firstgid":283,
         "image":"maps\/Platforma2\/dragulj.png",
         "imageheight":131,
         "imagewidth":268,
         "margin":0,
         "name":"dragulj",
         "spacing":0,
         "tilecount":32,
         "tileheight":32,
         "tilewidth":32,
         "transparentcolor":"#ff00ff"
        }, 
        {
         "columns":8,
         "firstgid":315,
         "image":"maps\/Platforma2\/rick.png",
         "imageheight":131,
         "imagewidth":259,
         "margin":0,
         "name":"rick",
         "spacing":0,
         "tilecount":32,
         "tileheight":32,
         "tilewidth":32,
         "transparentcolor":"#ff00ff"
        }],
 "tilewidth":32,
 "type":"map",
 "version":"1.9",
 "width":15
});