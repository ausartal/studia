public class Main {
    public static void main(String[] args) {
        Manager manager = new Manager("Budi");
        Department sales = new Department("Penjualan", manager);
        Employee rina = new Employee("Rina", sales);
        System.out.println(rina.managerName());
        System.out.println(rina.departmentName());
        System.out.println(rina.describe());
    }
}
