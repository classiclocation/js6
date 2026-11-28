function deepCopy(value, seen = new WeakMap()) {
  if (value === null || typeof value !== "object") return value;
  if (seen.has(value)) return seen.get(value);

  const result = Array.isArray(value) ? [] : {};
  seen.set(value, result);
  for (const [key, item] of Object.entries(value)) {
    result[key] = deepCopy(item, seen);
  }
  return result;
}

const user = {
  personal: { name: "Maria", age: 25 },
  settings: { theme: "dark", notifications: { email: true } },
  address: { city: "Kyiv", street: "Khreshchatyk" },
  friends: [{ name: "Ivan" }, { name: "Olia" }],
  history: [{ action: "login", details: { device: "phone" } }],
};

if (require.main === module) {
  const copy = deepCopy(user);
  copy.personal.name = "Anna";
  copy.settings.notifications.email = false;
  copy.address.city = "Lviv";
  copy.friends[0].name = "Petro";
  copy.history[0].details.device = "laptop";

  console.log({ original: user, copy });
  console.log("Original unchanged:",
    user.personal.name === "Maria" &&
    user.settings.notifications.email === true &&
    user.address.city === "Kyiv" &&
    user.friends[0].name === "Ivan" &&
    user.history[0].details.device === "phone");
}

module.exports = { deepCopy, user };
