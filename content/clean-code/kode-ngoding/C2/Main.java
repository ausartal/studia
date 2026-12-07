import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Shape> shapes = new ArrayList<>();
        shapes.add(new Rectangle("Papan", 6, 4));
        shapes.add(new Circle("Koin", 3));
        shapes.add(new Triangle("Segitiga", 8, 5));
        shapes.sort(Comparator.comparingDouble(Shape::area));
        for (Shape s : shapes) {
            System.out.println(s.describe());
        }
    }
}
