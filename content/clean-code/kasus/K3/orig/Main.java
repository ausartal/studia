import java.util.List;

public class Main {
    public static void main(String[] args) {
        OrderManager manager = new OrderManager();
        CartPreview preview = new CartPreview();
        SalesReport report = new SalesReport();

        Order first = new Order(1, true);
        first.add(new PhysicalBook("Clean Code", 250000, 800));
        first.add(new EBook("Design Patterns", 150000));

        Order second = new Order(2, false);
        second.add(new PhysicalBook("Refactoring", 300000, 1200));
        second.add(new EBook("Java Dasar", 80000));
        second.add(new EBook("Design Patterns", 150000));

        System.out.println(preview.estimate(first));
        System.out.println(manager.checkout(first));
        System.out.println(manager.checkout(second));
        System.out.println(report.summary(List.of(first, second)));
        manager.auditLog().forEach(System.out::println);
    }
}
