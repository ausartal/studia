public class Main {
    public static void main(String[] args) {
        LabService lab = new LabService();
        Equipment osc = new Equipment("Osiloskop", 5);
        Equipment multi = new Equipment("Multimeter", 3);
        Equipment solder = new Equipment("Solder", 2);
        lab.add(osc);
        lab.add(multi);
        lab.add(solder);

        System.out.println(lab.borrow(osc, 3, "praktikum")
                ? "Pinjam Osiloskop x3 berhasil" : "Pinjam Osiloskop x3 gagal");
        System.out.println(lab.borrow(solder, 5, "proyek")
                ? "Pinjam Solder x5 berhasil" : "Pinjam Solder x5 gagal");
        System.out.println(new TextReporter().render(lab.all(), true));
        for (Equipment e : lab.low()) {
            System.out.println("Menipis: " + e.getName());
        }
    }
}
