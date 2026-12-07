public class Main {
    public static void main(String[] args) {
        Order order = new Order("PS-1");
        System.out.println(order.status());
        order.moveTo(OrderStatus.PAID);
        order.moveTo(OrderStatus.SHIPPED);
        System.out.println(order.status());
        try {
            order.moveTo(OrderStatus.NEW);
        } catch (IllegalStateException e) {
            System.out.println("Ditolak: " + e.getMessage());
        }
        order.moveTo(OrderStatus.DONE);
        try {
            order.moveTo(OrderStatus.CANCELLED);
        } catch (IllegalStateException e) {
            System.out.println("Ditolak: " + e.getMessage());
        }
        System.out.println(order.status());
    }
}
