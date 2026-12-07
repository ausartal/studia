import java.util.ArrayList;
import java.util.List;

public class LabService {
    private final List<Equipment> list = new ArrayList<>();
    private String lastUser;

    void add(Equipment e) {
        list.add(e);
    }

    // meminjam alat dari lab
    boolean borrow(Equipment e, int n, String reason) {
        // cek apakah stok cukup
        if (e.getStock() >= n) {
            e.setStock(e.getStock() - n);
            return true;
        }
        return false;
    }

    // alat yang stoknya kurang dari 3
    List<Equipment> low() {
        List<Equipment> result = new ArrayList<>();
        for (Equipment e : list) {
            if (e.getStock() < 3) {
                result.add(e);
            }
        }
        return result;
    }

    String oldReport() {
        return "laporan lama";
    }

    List<Equipment> all() {
        return list;
    }
}
