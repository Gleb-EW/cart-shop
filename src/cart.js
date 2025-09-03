/**
 * @typedef {Object} Item
 * @property {number} id
 * @property {string} title
 * @property {number} price
 */

class Cart {
  constructor() {
    /** @type {Item[]} */
    this.items = [];
  }

  /**
   * Добавляет объект в корзину
   * @param {Item} item
   * @returns {void}
   */
  add(item) {
    this.items.push(item);
  }

  /**
   * Удаляет объект из корзины
   * @param {Item} item
   * @returns {void}
   */
  remove(item) {
    const index = this.items.indexOf(item);
    if (index > -1) {
      this.items.splice(index, 1);
    }
  }

  /**
   * Удаляет объект по id
   * @param {number} id
   * @returns {void}
   */
  removeById(id) {
    this.items = this.items.filter(item => item.id !== id);
  }

  /**
   * Возвращает список всех объектов в корзине
   * @returns {Item[]}
   */
  getItems() {
    return this.items;
  }

  /**
   * Суммарная стоимость без скидки
   * @returns {number}
   */
  getTotalPrice() {
    return this.items.reduce((sum, item) => sum + (item.price || 0), 0);
  }

  /**
   * Суммарная стоимость со скидкой
   * @param {number} discount - процент скидки (0-100)
   * @returns {number}
   */
  getTotalPriceWithDiscount(discount) {
    const total = this.getTotalPrice();
    return total * (1 - discount / 100);
  }

  /**
   * Количество предметов
   * @returns {number}
   */
  getTotalCount() {
    return this.items.length;
  }
}

module.exports = Cart;
