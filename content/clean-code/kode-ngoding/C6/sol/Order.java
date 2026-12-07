public class Order {
    private final String id;
    private OrderStatus status = OrderStatus.NEW;

    Order(String id) {
        this.id = id;
    }

    void moveTo(OrderStatus next) {
        if (!status.canMoveTo(next)) {
            throw new IllegalStateException(status + " tidak bisa menjadi " + next);
        }
        status = next;
    }

    OrderStatus status() {
        return status;
    }
}
