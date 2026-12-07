public class Main {
    public static void main(String[] args) {
        String[] names = {"Rina", "Budi", "Sari", "Tono"};
        int[] midterm = {90, 60, 75, 40};
        int[] finals = {88, 70, 80, 50};
        int[] tasks = {95, 65, 70, 45};
        new GradeReport().print(names, midterm, finals, tasks);
    }
}
