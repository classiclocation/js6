function nonNegativeNumber(value, name) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name} must be nonnegative finite number`);
  }
}

const character = {
  name: "Olena",
  level: 1,
  health: { current: 80, max: 100 },
  mana: { current: 30, max: 30 },
  attributes: { strength: 8, agility: 12, intelligence: 14 },
  inventory: [],
  activeEffects: [],

  takeDamage(amount) {
    nonNegativeNumber(amount, "Damage");
    this.health.current = Math.max(0, this.health.current - amount);
    return this.health.current;
  },

  heal(amount) {
    nonNegativeNumber(amount, "Healing");
    this.health.current = Math.min(this.health.max, this.health.current + amount);
    return this.health.current;
  },

  levelUp() {
    this.level += 1;
    this.health.max += 10;
    this.health.current = this.health.max;
    this.mana.max += 5;
    this.mana.current = this.mana.max;
    this.attributes.strength += 1;
    this.attributes.agility += 1;
    this.attributes.intelligence += 1;
    return this.level;
  },

  addItem(item) {
    if (!item || typeof item !== "object" || typeof item.name !== "string") {
      throw new TypeError("item must be object with name");
    }
    this.inventory.push({ ...item });
    return this.inventory.length;
  },
};

if (require.main === module) {
  character.takeDamage(200);
  character.heal(150);
  character.levelUp();
  const sword = { name: "Sword", damage: 12 };
  character.addItem(sword);
  character.activeEffects.push({ name: "Protection", duration: 3 });
  character.attributes["luck"] = 5;

  const copy = {
    ...character,
    health: { ...character.health },
    mana: { ...character.mana },
    attributes: { ...character.attributes },
    inventory: character.inventory.map((item) => ({ ...item })),
    activeEffects: character.activeEffects.map((effect) => ({ ...effect })),
  };
  copy.takeDamage(20);
  console.log({ character, copy, originalHealthUnaffected: character.health.current === 110 });
}

module.exports = { character };
