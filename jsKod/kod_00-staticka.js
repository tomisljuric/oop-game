class Postavke {

  constructor() {
    if (this instanceof Postavke) {
      throw new Error("Statička klasa nema instance!");
    }
  }

  /** @type {Rick} */
  static rick;

  /** @type {Rick2} */
  static rick2;

  /** @type {Goolu1} */
  static goolu1;

  /** @type {Goolu2} */
  static goolu2;

  /** @type {Goolu3} */
  static goolu3;

  /** @type {Goolu4} */
  static goolu4;

  /** @type {Goolu5} */
  static goolu5;

  /** @type {Goolu6} */
  static goolu6;

  /** @type {Goolu7} */
  static goolu7;
  
  /** @type {Explosive} */
  static explosive;

  /** @type {Gem} */
  static gem;

  /** @type {Arrow} */
  static arrow;

  
}

