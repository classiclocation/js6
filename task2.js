const settingNames = ["theme", "language", "notifications"];
const initialValues = ["light", "uk", true];

const userSettings = {
  values: Object.fromEntries(settingNames.map((name, index) => [name, initialValues[index]])),

  set(name, value) {
    if (typeof name !== "string" || name.trim() === "") {
      throw new TypeError("Setting name must be nonempty string");
    }
    this.values = { ...this.values, [name]: value };
    return value;
  },

  remove(name) {
    return delete this.values[name];
  },

  get(name) {
    return Object.hasOwn(this.values, name) ? this.values[name] : undefined;
  },
};

if (require.main === module) {
  userSettings.set(settingNames[0], "dark");
  userSettings.set("fontSize", 16);
  userSettings.remove("notifications");

  const names = Object.keys(userSettings.values);
  const entries = Object.entries(userSettings.values);
  const copiedValues = Object.fromEntries(entries);
  console.log({ names, entries, copiedValues, theme: userSettings.get("theme") });
}

module.exports = { userSettings };
