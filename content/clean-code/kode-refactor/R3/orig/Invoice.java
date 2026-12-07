public class Invoice {
    int total(int subtotal) {
        int tax = subtotal * 10 / 100;
        int service = subtotal * 5 / 100;
        return subtotal + tax + service;
    }
}
