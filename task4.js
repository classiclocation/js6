function checkNonNegative(value, name) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name} must be nonnegative finite number`);
  }
}

function createProduct(name, price, category, quantity, extra = {}) {
  if (typeof name !== "string" || !name.trim() || typeof category !== "string" || !category.trim()) {
    throw new TypeError("Name and category must be nonempty strings");
  }
  checkNonNegative(price, "Price");
  if (!Number.isSafeInteger(quantity) || quantity < 0) {
    throw new RangeError("Quantity must be nonnegative integer");
  }
  const merged = Object.assign({}, extra, { name, price, category, quantity });
  return {
    ...merged,
    addStock(amount) {
      if (!Number.isSafeInteger(amount) || amount < 0) throw new RangeError("invalid quantity");
      this.quantity += amount;
      return this.quantity;
    },
    removeStock(amount) {
      if (!Number.isSafeInteger(amount) || amount < 0 || amount > this.quantity) {
        throw new RangeError("insufficient stock or invalid quantity");
      }
      this.quantity -= amount;
      return this.quantity;
    },
  };
}

const shop = {
  products: [],
  addProduct(product) {
    if (this.findProduct(product.name)) throw new Error("Product with this name already exists");
    this.products.push(product);
  },
  findProduct(name) {
    return this.products.find((product) => product.name === name);
  },
  removeProduct(name) {
    const index = this.products.findIndex((product) => product.name === name);
    if (index < 0) return false;
    this.products.splice(index, 1);
    return true;
  },
  changePrice(name, price) {
    checkNonNegative(price, "Price");
    const product = this.findProduct(name);
    if (!product) throw new Error("Product not found");
    product.price = price;
  },
  totalValue() {
    return this.products.reduce((total, product) => total + product.price * product.quantity, 0);
  },
};

if (require.main === module) {
  const laptop = createProduct("Laptop", 30000, "Electronics", 3, { brand: "Lenovo", color: "gray" });
  shop.addProduct(laptop);
  shop.addProduct(createProduct("Mouse", 600, "Accessories", 10, { wireless: true }));
  laptop.addStock(2);
  laptop.removeStock(1);
  shop.changePrice("Mouse", 550);
  console.log({ found: shop.findProduct("Laptop"), total: shop.totalValue() });
  shop.removeProduct("Mouse");
  console.log("After removal:", shop.totalValue());
}

module.exports = { createProduct, shop };
