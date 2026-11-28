const Character = {
  name: "",
  health: 100,
  attack() {
    return `${this.name} attacks for 5 damage`;
  },
};

const Warrior = Object.create(Character);
Warrior.attack = function () {
  return `${this.name} strikes with sword for 12 damage`;
};
Warrior.raiseShield = function () {
  return `${this.name} raises shield`;
};

const Mage = Object.create(Character);
Mage.attack = function () {
  return `${this.name} attacks with spell for 15 damage`;
};
Mage.castSpell = function (spell) {
  return `${this.name} casts ${spell}`;
};

const Archer = Object.create(Character);
Archer.attack = function () {
  return `${this.name} shoots an arrow for 10 damage`;
};
Archer.aim = function () {
  return `${this.name} takes aim`;
};

function createHero(prototype, name, health = 100) {
  return Object.assign(Object.create(prototype), { name, health });
}

if (require.main === module) {
  const warrior = createHero(Warrior, "Taras");
  const mage = createHero(Mage, "Marta", 80);
  const archer = createHero(Archer, "Lev");
  console.log(warrior.attack(), warrior.raiseShield());
  console.log(mage.attack(), mage.castSpell("fireball"));
  console.log(archer.attack(), archer.aim());
  console.log("Prototype chain:", Object.getPrototypeOf(warrior) === Warrior,
    Object.getPrototypeOf(Warrior) === Character);
}

module.exports = { Character, Warrior, Mage, Archer, createHero };
