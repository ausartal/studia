import java.util.List;

public abstract class Exporter {
    // hook untuk kebutuhan format lain nanti
    protected void beforeExport() {
    }

    abstract String export(List<Item> items, String currency);
}
