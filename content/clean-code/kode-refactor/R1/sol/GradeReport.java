import java.util.List;

public class GradeReport {
    void print(List<Student> students) {
        for (Student student : students) {
            System.out.println(line(student));
        }
        System.out.println("Rata-rata: " + average(students));
    }

    private String line(Student student) {
        Grade grade = student.grade();
        String status = grade.passed() ? "LULUS" : "TIDAK LULUS";
        return student.name() + " | " + student.score() + " | " + grade + " | " + status;
    }

    private int average(List<Student> students) {
        int total = 0;
        for (Student student : students) {
            total += student.score();
        }
        return total / students.size();
    }
}
