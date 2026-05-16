(function(name,data){
    if(typeof onTileMapLoaded === 'undefined') {
     if(typeof TileMaps === 'undefined') TileMaps = {};
     TileMaps[name] = data;
    } else {
     onTileMapLoaded(name,data);
    }
    if(typeof module === 'object' && module && module.exports) {
     module.exports = data;
    }})("rickdangerous",
   { "compressionlevel":-1,
    "height":10,
    "infinite":false,
    "layers":[
           {
            "data":[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
               18, 18, 45, 45, 45, 45, 0, 0, 29, 45, 45, 45, 0, 0, 0,
               0, 18, 26, 26, 26, 26, 26, 26, 26, 26, 26, 0, 0, 0, 0,
               0, 0, 26, 108, 30, 30, 30, 30, 30, 30, 30, 158, 0, 0, 0,
               0, 0, 0, 0, 108, 108, 0, 0, 0, 0, 0, 108, 38, 45, 0,
               0, 0, 0, 0, 108, 45, 0, 45, 45, 108, 158, 45, 45, 45, 0,
               0, 0, 0, 0, 0, 0, 0, 108, 0, 0, 0, 0, 0, 0, 0,
               0, 0, 0, 0, 0, 0, 108, 109, 101, 109, 108, 108, 0, 0, 0,
               0, 0, 0, 0, 0, 0, 108, 108, 108, 108, 108, 108, 149, 149, 149,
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
            "data":[9, 10, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 8,
               0, 0, 0, 0, 0, 0, 27, 28, 0, 0, 0, 0, 14, 15, 8,
               27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 155, 24, 8, 8,
               33, 27, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 24, 8, 8,
               50, 50, 50, 51, 0, 0, 155, 155, 155, 155, 155, 0, 0, 0, 16,
               58, 58, 58, 59, 0, 0, 156, 0, 0, 0, 0, 0, 0, 0, 96,
               58, 58, 58, 58, 50, 50, 59, 0, 155, 155, 155, 155, 103, 104, 56,
               57, 58, 58, 58, 58, 58, 0, 0, 0, 0, 0, 0, 103, 104, 56,
               65, 66, 58, 58, 201, 201, 0, 0, 0, 0, 0, 0, 0, 0, 0,
               58, 58, 58, 201, 201, 201, 195, 195, 195, 195, 195, 195, 198, 198, 198],
            "height":10,
            "id":2,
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
                    "gid":242,
                    "height":10,
                    "id":27,
                    "name":"spike1",
                    "rotation":0,
                    "visible":true,
                    "width":20,
                    "x":105.333,
                    "y":128.667
                   }, 
                   {
                    "class":"",
                    "gid":242,
                    "height":10,
                    "id":28,
                    "name":"spike2",
                    "rotation":0,
                    "visible":true,
                    "width":20,
                    "x":129.333,
                    "y":191
                   }, 
                   {
                    "class":"",
                    "gid":242,
                    "height":10,
                    "id":29,
                    "name":"spike3",
                    "rotation":0,
                    "visible":true,
                    "width":20,
                    "x":193.333,
                    "y":288
                   }, 
                   {
                    "class":"",
                    "gid":256,
                    "height":32,
                    "id":30,
                    "name":"maska1",
                    "rotation":0,
                    "visible":true,
                    "width":32,
                    "x":354.667,
                    "y":72
                   }, 
                   {
                    "class":"",
                    "gid":256,
                    "height":32,
                    "id":31,
                    "name":"maska2",
                    "rotation":0,
                    "visible":true,
                    "width":32,
                    "x":158.667,
                    "y":198.667
                   }, 
                   {
                    "class":"",
                    "gid":256,
                    "height":32,
                    "id":32,
                    "name":"maska3",
                    "rotation":0,
                    "visible":true,
                    "width":32,
                    "x":420,
                    "y":198.667
                   }, 
                   {
                    "class":"",
                    "gid":247,
                    "height":32,
                    "id":33,
                    "name":"eksploziv",
                    "rotation":0,
                    "visible":true,
                    "width":32,
                    "x":446.167,
                    "y":35.3333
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
            "data":[210, 211, 212, 213, 214, 215, 218, 222, 223, 224, 225, 226, 227, 230, 0,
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
            "id":3,
            "name":"rick",
            "opacity":1,
            "properties":[
                   {
                    "name":"class",
                    "type":"string",
                    "value":"rick"
                   }],
            "type":"tilelayer",
            "visible":true,
            "width":15,
            "x":0,
            "y":0
           }, 
           {
            "data":[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
               260, 261, 262, 263, 264, 265, 0, 0, 0, 0, 0, 0, 0, 0, 0,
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
            "name":"goolu",
            "opacity":1,
            "properties":[
                   {
                    "name":"class",
                    "type":"string",
                    "value":"goolu"
                   }],
            "type":"tilelayer",
            "visible":true,
            "width":15,
            "x":0,
            "y":0
           }],
    "nextlayerid":6,
    "nextobjectid":34,
    "orientation":"orthogonal",
    "renderorder":"right-down",
    "tiledversion":"1.9.2",
    "tileheight":32,
    "tilesets":[
           {
            "columns":8,
            "firstgid":1,
            "image":"sa2.png",
            "imageheight":832,
            "imagewidth":256,
            "margin":0,
            "name":"mapa1",
            "spacing":0,
            "tilecount":208,
            "tileheight":32,
            "tilewidth":32,
            "transparentcolor":"#ff00ff"
           }, 
           {
            "columns":8,
            "firstgid":209,
            "image":"rick.png",
            "imageheight":131,
            "imagewidth":259,
            "margin":0,
            "name":"rick",
            "spacing":0,
            "tilecount":32,
            "tileheight":32,
            "tilewidth":32,
            "transparentcolor":"#ff00ff"
           }, 
           {
            "columns":0,
            "firstgid":241,
            "grid":
               {
                "height":1,
                "orientation":"orthogonal",
                "width":1
               },
            "margin":0,
            "name":"items",
            "spacing":0,
            "tilecount":2,
            "tileheight":20,
            "tiles":[
              {
               "id":0,
               "image":"..\/..\/spikes_up.png",
               "imageheight":20,
               "imagewidth":40
              }],
            "tilewidth":40
           }, 
           {
            "columns":8,
            "firstgid":245,
            "image":"goolu.png",
            "imageheight":130,
            "imagewidth":262,
            "margin":0,
            "name":"goolu",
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