import java.util.List;

public abstract class Reporter {
    // dipanggil sebelum render, untuk format lain nanti
    protected void init() {
    }

    abstract String render(List<Equipment> items, boolean color);
}
