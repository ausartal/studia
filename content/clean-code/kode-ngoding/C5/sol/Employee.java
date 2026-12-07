public class Employee {
    private final String name;
    private final Department department;

    Employee(String name, Department department) {
        this.name = name;
        this.department = department;
    }

    String managerName() {
        return department.managerName();
    }

    String departmentName() {
        return department.name();
    }

    String describe() {
        return name + " (" + departmentName() + ") dipimpin " + managerName();
    }
}
