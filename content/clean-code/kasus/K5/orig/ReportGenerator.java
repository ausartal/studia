import java.util.List;

public class ReportGenerator {
    String report(List<Item> items) {
        StringBuilder sb = new StringBuilder();
        int t = 0;
        for (Item i : items) {
            t += i.getPrice() * i.getQty();
        }
        sb.append("Total nilai stok: ").append(new RupiahFormatter().format(t));
        // daftar barang yang stoknya menipis
        for (Item i : items) {
            if (i.getQty() < 5) {
                sb.append("\nMenipis: ").append(i.getName());
            }
        }
        return sb.toString();
    }

    // laporan versi lama, sudah tidak dipakai
    String legacyReport(List<Item> items) {
        return "LAPORAN LAMA " + items.size();
    }
}
