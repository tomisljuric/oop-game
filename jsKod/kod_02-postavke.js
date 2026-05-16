//#region okvir
/// <reference path="../otter/lib-00-GameSettings.js"/>
/// <reference path="../otter/lib-01-tiled.js"/>
/// <reference path="../otter/lib-02-sensing.js"/>
/// <reference path="../otter/lib-03-display.js"/>
/// <reference path="../otter/lib-04-engine.js"/>
/// <reference path="../otter/lib-05-game.js"/>
/// <reference path="../otter/lib-06-main.js"/>
//#endregion
/// <reference path="kod_01-likovi.js"/>


// što će se pokrenuti kad se klikne button Setup:
let btnSetupGame = document.getElementById("btnSetupGame");
btnSetupGame.addEventListener("click", setup);

function setup() {

  GAME.clearSprites();

  let odabrana = GAME.activeWorldMap.name;
  GameSettings.output(odabrana);

  switch (odabrana) {
    

    case "rickdangerous":
      setupMapa1();
      break;

    case "rickdangerouslevel2":
      setupMapa2();
      break;

    default:
      throw "Ne postoji setup za " + GAME.activeWorldMap.name;
      break;
  }

  render_main();
}

/* LEVELS */

function setupMapa1() {
  GAME.clearSprites();

  GAME.activeWorldMap.setCollisions("Platforma");

  Postavke.rick=new Rick(GAME.getSpriteLayer("rick"));
  GAME.addSprite(Postavke.rick);

  Postavke.goolu1=new Goolu1(220, 255, GAME.getSpriteLayer("goolu1"));
  GAME.addSprite(Postavke.goolu1);

  Postavke.goolu2=new Goolu2(250, 160, GAME.getSpriteLayer("goolu2"));
  GAME.addSprite(Postavke.goolu2);

  Postavke.goolu3=new Goolu3(185, 90, GAME.getSpriteLayer("goolu3"));
  GAME.addSprite(Postavke.goolu3);
  
  spike1=new Spike(GAME.getSpriteLayer("spike1"));
  GAME.addSprite(spike1);
  spike1.visible=true;

  spike2=new Spike(GAME.getSpriteLayer("spike2"));
  GAME.addSprite(spike2);
  spike2.visible=true;

  spike3=new Spike(GAME.getSpriteLayer("spike3"));
  GAME.addSprite(spike3);
  spike3.visible=true;

  spike4=new Spike(GAME.getSpriteLayer("spike4"));
  GAME.addSprite(spike4);
  spike4.visible=true;

  spike5=new Spike(GAME.getSpriteLayer("spike5"));
  GAME.addSprite(spike5);
  spike5.visible=true;

  spike6=new Spike(GAME.getSpriteLayer("spike6"));
  GAME.addSprite(spike6);
  spike6.visible=true;

  maska1=new Mask(GAME.getSpriteLayer("maska1"));
  GAME.addSprite(maska1);

  maska2=new Mask(GAME.getSpriteLayer("maska2"));
  GAME.addSprite(maska2);

  maska3=new Mask(GAME.getSpriteLayer("maska3"));
  GAME.addSprite(maska3);

  Postavke.explosive=new Explosive(GAME.getSpriteLayer("eksploziv"));
  GAME.addSprite(Postavke.explosive);
  
  Postavke.arrow=new Arrow(GAME.getSpriteLayer("strelica"));
  Postavke.arrow.visible=true;
  GAME.addSprite(Postavke.arrow);

}

function setupMapa2() {
  GAME.clearSprites();

  GAME.activeWorldMap.setCollisions("Platforma");

  Postavke.rick2=new Rick2(GAME.getSpriteLayer("rick2"));
  GAME.addSprite(Postavke.rick2);

  Postavke.goolu4=new Goolu4(65,255, GAME.getSpriteLayer("goolu4"));
  GAME.addSprite(Postavke.goolu4);

  Postavke.goolu5=new Goolu5(125, 190, GAME.getSpriteLayer("goolu5"));
  GAME.addSprite(Postavke.goolu5);

  Postavke.goolu6=new Goolu6(65, 130, GAME.getSpriteLayer("goolu6"));
  GAME.addSprite(Postavke.goolu6);

  Postavke.goolu7=new Goolu7(125, 33, GAME.getSpriteLayer("goolu7"));
  GAME.addSprite(Postavke.goolu7);

  spike7=new Spike(GAME.getSpriteLayer("spike7"));
  GAME.addSprite(spike7);
  spike7.visible=true;

  spike8=new Spike(GAME.getSpriteLayer("spike8"));
  GAME.addSprite(spike8);
  spike8.visible=true;

  spike9=new Spike(GAME.getSpriteLayer("spike9"));
  GAME.addSprite(spike9);
  spike9.visible=true;

  spike10=new Spike(GAME.getSpriteLayer("spike10"));
  GAME.addSprite(spike10);
  spike10.visible=true;

  maska1=new Mask(GAME.getSpriteLayer("maska1"));
  GAME.addSprite(maska1);

  maska2=new Mask(GAME.getSpriteLayer("maska2"));
  GAME.addSprite(maska2);

  Postavke.explosive=new Explosive(GAME.getSpriteLayer("eksploziv"));
  GAME.addSprite(Postavke.explosive);

  Postavke.gem=new Gem(GAME.getSpriteLayer("dragulj"));
  GAME.addSprite(Postavke.gem);
  Postavke.gem.visible=true;
}


