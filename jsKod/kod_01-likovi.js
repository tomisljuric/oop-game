//#region okvir
/// <reference path="../otter/lib-00-GameSettings.js"/>
/// <reference path="../otter/lib-01-tiled.js"/>
/// <reference path="../otter/lib-02-sensing.js"/>
/// <reference path="../otter/lib-03-display.js"/>
/// <reference path="../otter/lib-04-engine.js"/>
/// <reference path="../otter/lib-05-game.js"/>
/// <reference path="../otter/lib-06-main.js"/>
//#endregion

class Man extends Sprite {
  constructor(x, y, layer) {
    
    super(x + 2, y + 2, 32 - 4, 32 - 4);

    if(this.constructor==Man) {
      throw new Error("Apstraktnu klasu se ne može instancirati.");
    }
    this.frame_sets = {};

    this.layer = layer;
    this.visible = true;

  }

  jump(h = 27) {

    if (!this.jumping) {

      this.jumping = true;
      this.velocity_y -= h;

    }
  }

}

class Rick extends Man {
  #zivoti;
  constructor(layer) {
    super(0, 20, layer);
    this.frame_sets = {
      "up": [1],
      "walk-up": [1],
      "right": [1],
      "walk-right": [2, 3, 4, 5, 6, 7],
      "down": [1],
      "walk-down": [1],
      "left": [8],
      "walk-left": [9, 10, 11, 12, 13, 14]
    };
    this.bodovi=0;
    this.#zivoti=4;
    this.okvir = false;
  }

  moveRight() {
    this.direction = 90;
    this.velocity_x += 1.0;
  }

  moveLeft() {
    this.direction = 270;
    this.velocity_x -= 1.0;
  }
  get zivoti() {
    return this.#zivoti;
  }
  set zivoti(v) {
    if(v<=0) {
      btnStop_click();
    }
    else {
      this.#zivoti=v;
    }
  }

  gubljenjezivota() {
    this.start();
    this.zivoti--;
  }

  start() {
    this.x=0;
    this.y=20;
  }

  collect(c){
    if(c.value == undefined){
      throw c.getType() + "nema value!";
    }
    c.visible = false;
    this.bodovi += c.value;
  }

  pucaj1(p) {
    p.x=this.x;
    p.y=this.y;
    p.visible=true;
    p.put1=0;
    p.move1=true;
  }

  pucaj2(p) {
    p.x=this.x;
    p.y=this.y;
    p.visible=true;
    p.put2=0;
    p.move2=true;
  }

}

class Rick2 extends Man {
  #zivoti;
  constructor(layer) {
    super(0, 225, layer);
    this.frame_sets = {
      "up": [1],
      "walk-up": [1],
      "right": [1],
      "walk-right": [2, 3, 4, 5, 6, 7],
      "down": [1],
      "walk-down": [1],
      "left": [8],
      "walk-left": [9, 10, 11, 12, 13]
    };
    this.bodovi=0;
    this.#zivoti=4;
    this.okvir = false;
  }

  moveRight() {
    this.direction = 90;
    this.velocity_x += 1.0;
  }

  moveLeft() {
    this.direction = 270;
    this.velocity_x -= 1.0;
  }
  get zivoti() {
    return this.#zivoti;
  }
  set zivoti(v) {
    if(v<=0) {
      btnStop_click();
    }
    else {
      this.#zivoti=v;
    }
  }

  gubljenjezivota() {
    this.start();
    this.zivoti--;
  }

  start() {
    this.x=0;
    this.y=225;
  }

  collect(c){
    if(c.value == undefined){
      throw c.getType() + "nema value!";
    }
    c.visible = false;
    this.bodovi += c.value;
  }

  pucaj1(p) {
    p.x=this.x;
    p.y=this.y;
    p.visible=true;
    p.put1=0;
    p.move1=true;
  }

  pucaj2(p) {
    p.x=this.x;
    p.y=this.y;
    p.visible=true;
    p.put2=0;
    p.move2=true;
  }

}


class Goolu1 extends Man {
  constructor(x, y, layer) {
    super(x, y, layer);
    this.frame_sets = {
      "up": [16],
      "walk-up": [16],
      "right": [16],
      "walk-right": [17, 18],
      "down": [16],
      "walk-down": [16],
      "left": [19],
      "walk-left": [20, 21]
    };
    this.okvir = false;
    this.destinationX = 200; 
  }

  moveRight() {
    this.direction = 90;
    this.velocity_x += 0.8;
    
  }

  moveLeft() {
    this.direction = 270;
    this.velocity_x -= 0.8;
  }
  
  

  updatePosition() {
    super.updatePosition(2, 0.8);
    
    this.destinationX++;
    if(this.destinationX>255 && this.destinationX<314)
    {
      this.moveLeft();
      
    }
    else
    {
      this.moveRight();
      if(this.destinationX>315)
      {
        this.destinationX=200;
      }
    }
  }
  
  
  
}

class Goolu2 extends Man {
  constructor(x, y, layer) {
    super(x, y, layer);
    this.frame_sets = {
      "up": [31],
      "walk-up": [31],
      "right": [31],
      "walk-right": [32, 33],
      "down": [31],
      "walk-down": [31],
      "left": [34],
      "walk-left": [35, 36]
    };
    this.okvir = false;
    this.destinationX = 200; 
  }

  moveRight() {
    this.direction = 90;
    this.velocity_x += 0.7;
    
  }

  moveLeft() {
    this.direction = 270;
    this.velocity_x -= 0.7;
  }
  
  

  updatePosition() {
    super.updatePosition(2, 0.8);
    
    this.destinationX++;
    if(this.destinationX>245 && this.destinationX<294)
    {
      this.moveLeft();
      
    }
    else
    {
      this.moveRight();
      if(this.destinationX>295)
      {
        this.destinationX=200;
      }
    }
  }
  
  
  
}

class Goolu3 extends Man {
  constructor(x, y, layer) {
    super(x, y, layer);
    this.frame_sets = {
      "up": [46],
      "walk-up": [46],
      "right": [46],
      "walk-right": [47, 48],
      "down": [46],
      "walk-down": [46],
      "left": [49],
      "walk-left": [50, 51]
    };
    this.okvir = false;
    this.destinationX = 200; 
  }

  moveRight() {
    this.direction = 90;
    this.velocity_x += 0.5;
    
  }

  moveLeft() {
    this.direction = 270;
    this.velocity_x -= 0.5;
  }
  
  

  updatePosition() {
    super.updatePosition(2, 0.8);
    
    this.destinationX++;
    if(this.destinationX>260 && this.destinationX<324)
    {
      this.moveLeft();
      
    }
    else
    {
      this.moveRight();
      if(this.destinationX>325)      
      {
        this.destinationX=200;
      }
    }
  }
  
  
  
}

class Goolu4 extends Man {
  constructor(x, y, layer) {
    super(x, y, layer);
    this.frame_sets = {
      "up": [16],
      "walk-up": [16],
      "right": [16],
      "walk-right": [17, 18],
      "down": [16],
      "walk-down": [16],
      "left": [19],
      "walk-left": [20, 21]
    };
    this.okvir = false;
    this.destinationX = 200; 
  }

  moveRight() {
    this.direction = 90;
    this.velocity_x += 1.0;
    
  }

  moveLeft() {
    this.direction = 270;
    this.velocity_x -= 1.0;
  }
  
  

  updatePosition() {
    super.updatePosition(2, 0.8);
    
    this.destinationX++;
    if(this.destinationX>270 && this.destinationX<338)
    {
      this.moveLeft();
      
    }
    else
    {
      this.moveRight();
      if(this.destinationX>339)      
      {
        this.destinationX=200;
      }
    }
  }
  
  
  
}

class Goolu5 extends Man {
  constructor(x, y, layer) {
    super(x, y, layer);
    this.frame_sets = {
      "up": [31],
      "walk-up": [31],
      "right": [31],
      "walk-right": [32, 33],
      "down": [31],
      "walk-down": [31],
      "left": [34],
      "walk-left": [35, 36]
    };
    this.okvir = false;
    this.destinationX = 200; 
  }

  moveRight() {
    this.direction = 90;
    this.velocity_x += 1.2;
    
  }

  moveLeft() {
    this.direction = 270;
    this.velocity_x -= 1.2;
  }
  
  

  updatePosition() {
    super.updatePosition(2, 0.8);
    
    this.destinationX++;
    if(this.destinationX>228 && this.destinationX<255)
    {
      this.moveLeft();
      
    }
    else
    {
      this.moveRight();
      if(this.destinationX>256)      
      {
        this.destinationX=200;
      }
    }
  }
  
  
  
}

class Goolu6 extends Man {
  constructor(x, y, layer) {
    super(x, y, layer);
    this.frame_sets = {
      "up": [46],
      "walk-up": [46],
      "right": [46],
      "walk-right": [47, 48],
      "down": [46],
      "walk-down": [46],
      "left": [49],
      "walk-left": [50, 51]
    };
    this.okvir = false;
    this.destinationX = 200; 
  }

  moveRight() {
    this.direction = 90;
    this.velocity_x += 1.4;
    
  }

  moveLeft() {
    this.direction = 270;
    this.velocity_x -= 1.4;
  }
  
  

  updatePosition() {
    super.updatePosition(2, 0.8);
    
    this.destinationX++;
    if(this.destinationX>227 && this.destinationX<258)
    {
      this.moveLeft();
      
    }
    else
    {
      this.moveRight();
      if(this.destinationX>259)      
      {
        this.destinationX=200;
      }
    }
  }
  
  
  
}

class Goolu7 extends Man {
  constructor(x, y, layer) {
    super(x, y, layer);
    this.frame_sets = {
      "up": [61],
      "walk-up": [61],
      "right": [61],
      "walk-right": [62, 63],
      "down": [61],
      "walk-down": [61],
      "left": [64],
      "walk-left": [65, 66]
    };
    this.okvir = false;
    this.destinationX = 200;
  }

  moveRight() {
    this.direction = 90;
    this.velocity_x += 1.5;
    
  }

  moveLeft() {
    this.direction = 270;
    this.velocity_x -= 1.5;
  }
  
  

  updatePosition() {
    super.updatePosition(2, 0.8);
    
    this.destinationX++;
    if(this.destinationX>219 && this.destinationX<237)
    {
      this.moveLeft();
      
    }
    else
    {
      this.moveRight();
      if(this.destinationX>238)      
      {
        this.destinationX=200;
      }
    }
  }
  
  
  
}




class Collectable extends Item {
  constructor(layer) {
    super(layer);
  
    if(this.constructor==Collectable) {
      throw new Error("Apstraktnu klasu se ne može instancirati.");
    }
  }

  getType() {
    return this.constructor.name;
  }

  updatePosition() {

  }
}

class Explosive extends Item {
  #put1;
  #put2;
  constructor(layer, m1, m2, put1, put2) {
    super(layer);
    this.move1=m1;
    this.move2=m2;
    this.#put1=put1;
    this.#put2=put2;
  }

  get put1() {
    return this.#put1;
  }

  set put1(v) {
    if(v>25) {
      this.move1=false;
      this.visible=false;
      this.#put1=0;
    }
    else
    {
      this.#put1=v;
    }
  }

  get put2() {
    return this.#put2;
  }

  set put2(v) {
    if(v>25) {
      this.move2=false;
      this.visible=false;
      this.#put2=0;
    }
    else
    {
      this.#put2=v;
    }
  }

  updatePosition() {
    if(this.move1) {
      this.x+=5;
      this.put1+=5;
    }
    if(this.move2) {
      this.x-=5;
      this.put2+=5;
    }
  }

  stop() {
    this.move1=false;
    this.visible=false;
    this.put1=0;
    this.move2=false;
    this.put2=0;
  }


}


class Mask extends Collectable {
  constructor(layer) {
    super(layer);
    this.visible=true;
    this.value=500;
  }
  
}

class Spike extends Collectable {
  constructor(layer) {
    super(layer);
  }
}

class Gem extends Collectable {
  constructor(layer) {
    super(layer);
    this.value=0;
  }
}

class Arrow extends Collectable {
  constructor(layer) {
    super(layer);
  }
}

