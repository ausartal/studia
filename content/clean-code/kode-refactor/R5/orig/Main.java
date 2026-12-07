import java.util.List;

public class Main {
    public static void main(String[] args) {
        Zoo zoo = new Zoo();
        List<Bird> birds = List.of(new Sparrow("Pipit"), new Penguin("Pinguin"), new Sparrow("Gelatik"));
        System.out.println(zoo.showTime(birds));
        System.out.println(zoo.dailyReport(birds, 30));
    }
}
