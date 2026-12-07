import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Student> students = List.of(
                new Student("Rina", 90, 88, 95),
                new Student("Budi", 60, 70, 65),
                new Student("Sari", 75, 80, 70),
                new Student("Tono", 40, 50, 45));
        new GradeReport().print(students);
    }
}
