public class GradeReport {
    void print(String[] names, int[] midterm, int[] finals, int[] tasks) {
        for (int i = 0; i < names.length; i++) {
            int score = (midterm[i] * 30 + finals[i] * 40 + tasks[i] * 30) / 100;
            String grade;
            if (score >= 85) {
                grade = "A";
            } else if (score >= 70) {
                grade = "B";
            } else if (score >= 55) {
                grade = "C";
            } else {
                grade = "D";
            }
            String status;
            if (grade.equals("D")) {
                status = "TIDAK LULUS";
            } else {
                status = "LULUS";
            }
            System.out.println(names[i] + " | " + score + " | " + grade + " | " + status);
        }
        int total = 0;
        for (int i = 0; i < names.length; i++) {
            total += (midterm[i] * 30 + finals[i] * 40 + tasks[i] * 30) / 100;
        }
        System.out.println("Rata-rata: " + total / names.length);
    }
}
