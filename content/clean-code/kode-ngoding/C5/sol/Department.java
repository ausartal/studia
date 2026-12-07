public class Department {
    private final String name;
    private final Manager manager;

    Department(String name, Manager manager) {
        this.name = name;
        this.manager = manager;
    }

    String name() {
        return name;
    }

    String managerName() {
        return manager.name();
    }
}
