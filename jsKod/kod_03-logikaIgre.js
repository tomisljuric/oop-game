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
/// <reference path="kod_02-postavke.js"/>

/**
 * Promjena stanja likova - interakcije
 */
function update_main() {

  if (GAME.activeWorldMap.name == "rickdangerous")
    mapa1();
  else if (GAME.activeWorldMap.name == "rickdangerouslevel2")
    mapa2();

  GAME.update();

};

let brojacizgubljenihzivota=0;

function mapa1() {

  if (SENSING.left.active) {
    Postavke.rick.moveLeft();
  }

  if (SENSING.right.active) {
    Postavke.rick.moveRight();
  }

  if (SENSING.up.active) {
    Postavke.rick.jump();
  }
   
  if (SENSING.keyD.active){
    Postavke.rick.pucaj1(Postavke.explosive);
  }

  if(SENSING.keyA.active) {
    Postavke.rick.pucaj2(Postavke.explosive);
  }

  if(Postavke.explosive.touching(Postavke.goolu1)) {
    Postavke.goolu1.visible=false;
    Postavke.explosive.stop();
  }

  if(Postavke.explosive.touching(Postavke.goolu2)) {
    Postavke.goolu2.visible=false;
    Postavke.explosive.stop();
  }

  if(Postavke.explosive.touching(Postavke.goolu3)) {
    Postavke.goolu3.visible=false;
    Postavke.explosive.stop();
  }

  if(Postavke.rick.touching(maska1)) {
    Postavke.rick.collect(maska1);
    GameSettings.output(Postavke.rick.bodovi, true);
  }

  if(Postavke.rick.touching(maska2)) {
    Postavke.rick.collect(maska2);
    GameSettings.output(Postavke.rick.bodovi, true);
  }

  if(Postavke.rick.touching(maska3)) {
    Postavke.rick.collect(maska3);
    GameSettings.output(Postavke.rick.bodovi, true);
  }

  if(Postavke.rick.touching(Postavke.goolu1)) {
    Postavke.rick.gubljenjezivota();
    brojacizgubljenihzivota++;
  }
  if(Postavke.rick.touching(Postavke.goolu2)) {
    Postavke.rick.gubljenjezivota();
    brojacizgubljenihzivota++;
  }
  if(Postavke.rick.touching(Postavke.goolu3)) {
    Postavke.rick.gubljenjezivota();
    brojacizgubljenihzivota++;
  }

  if(Postavke.rick.touching(spike1)) {
    Postavke.rick.gubljenjezivota();
    brojacizgubljenihzivota++;
  }

  if(Postavke.rick.touching(spike3)) {
    Postavke.rick.gubljenjezivota();
    brojacizgubljenihzivota++;
  }
  if(Postavke.rick.touching(spike5)) {
    Postavke.rick.gubljenjezivota();
    brojacizgubljenihzivota++;
  }
  
  if(Postavke.rick.touching(Postavke.arrow)) {
    btnStop_click();
    // GAME.activeWorldMap.name=="rickdangerouslevel2"
    GAME.setActiveWorldMap("rickdangerouslevel2");

    setupMapa2();
    btnStart_click();
    // GameSettings.ChangeMap();
    // mapa2();
    // GAME.update();
    //btnGame.dispatchEvent(levelupEvent)
  }

  if(brojacizgubljenihzivota==4)
  {
    alert("GAME OVER!");
  }
GameSettings.output("Broj bodova: "+Postavke.rick.bodovi+" Broj zivota: "+Postavke.rick.zivoti,true);

}

function mapa2() {
  if (SENSING.left.active) {
    Postavke.rick2.moveLeft();
  }

  if (SENSING.right.active) {
    Postavke.rick2.moveRight();
  }

  if (SENSING.up.active) {
    Postavke.rick2.jump();
  }

  if(Postavke.rick2.touching(spike7)) {
    Postavke.rick2.gubljenjezivota();
  }

  if(Postavke.rick2.touching(spike9)) {
    Postavke.rick2.gubljenjezivota();
  }

  if (SENSING.keyD.active){
    Postavke.rick2.pucaj1(Postavke.explosive);
  }

  if(SENSING.keyA.active) {
    Postavke.rick2.pucaj2(Postavke.explosive);
  }

  if(Postavke.explosive.touching(Postavke.goolu4)) {
    Postavke.goolu4.visible=false;
    Postavke.explosive.stop();
  }

  if(Postavke.explosive.touching(Postavke.goolu5)) {
    Postavke.goolu5.visible=false;
    Postavke.explosive.stop();
  }

  if(Postavke.explosive.touching(Postavke.goolu6)) {
    Postavke.goolu6.visible=false;
    Postavke.explosive.stop();
  }

  if(Postavke.explosive.touching(Postavke.goolu7)) {
    Postavke.goolu7.visible=false;
    Postavke.explosive.stop();
  }

  if(Postavke.rick2.touching(maska1)) {
    Postavke.rick2.collect(maska1);
    GameSettings.output(Postavke.rick2.bodovi, true);
  }

  if(Postavke.rick2.touching(maska2)) {
    Postavke.rick2.collect(maska2);
    GameSettings.output(Postavke.rick2.bodovi, true);
  }

  if(Postavke.rick2.touching(Postavke.goolu4)) {
    Postavke.rick2.gubljenjezivota();
  }

  if(Postavke.rick2.touching(Postavke.goolu5)) {
    Postavke.rick2.gubljenjezivota();
  }

  if(Postavke.rick2.touching(Postavke.goolu6)) {
    Postavke.rick2.gubljenjezivota();
  }

  if(Postavke.rick2.touching(Postavke.goolu7)) {
    Postavke.rick2.gubljenjezivota();
  }

  if(Postavke.rick2.touching(Postavke.gem)) {
    Postavke.rick2.collect(Postavke.gem);
    alert("Čestitamo. Završili ste igru!");
    btnStop_click();
  }

  let novizivot=Postavke.rick2.zivoti-brojacizgubljenihzivota;

  GameSettings.output("Broj bodova: "+Postavke.rick.bodovi+" + "+Postavke.rick2.bodovi+" Broj zivota: "+novizivot,true);
  if(novizivot==0)
  {
    btnStop_click();
    alert("GAME OVER");
  }
}
