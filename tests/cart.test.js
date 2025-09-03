const Cart = require('../src/cart.js');

describe('Cart with prices', () => {
  let cart;

  beforeEach(() => {
    cart = new Cart();
    cart.add({ id: 1, title: 'Movie 1', price: 100 });
    cart.add({ id: 2, title: 'Movie 2', price: 200 });
    cart.add({ id: 3, title: 'Movie 3', price: 300 });
  });

  test('getTotalPrice should return total price without discount', () => {
    expect(cart.getTotalPrice()).toBe(600);
  });

  test('getTotalPriceWithDiscount should return total price with discount', () => {
    expect(cart.getTotalPriceWithDiscount(10)).toBe(540); // 10% скидка
    expect(cart.getTotalPriceWithDiscount(50)).toBe(300); // 50% скидка
  });

  test('removeById should remove item by id', () => {
    cart.removeById(2);
    const ids = cart.getItems().map(i => i.id);
    expect(ids).toEqual([1, 3]);
  });
});
