public class Main {
    public static void main(String[] args) {
        Lab lab = new Lab();
        Equipment osc = new Equipment("Osiloskop", 5);
        Equipment multi = new Equipment("Multimeter", 3);
        Equipment solder = new Equipment("Solder", 2);
        lab.add(osc);
        lab.add(multi);
        lab.add(solder);

        System.out.println(osc.borrow(3)
                ? "Pinjam Osiloskop x3 berhasil" : "Pinjam Osiloskop x3 gagal");
        System.out.println(solder.borrow(5)
                ? "Pinjam Solder x5 berhasil" : "Pinjam Solder x5 gagal");
        System.out.println(new LabReport().render(lab.all()));
        for (Equipment item : lab.lowStock()) {
            System.out.println("Menipis: " + item.name());
        }
    }
}
