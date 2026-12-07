public class Booking {
    private final Guest guest;
    private final Room room;
    private final int nights;

    Booking(Guest guest, Room room, int nights) {
        this.guest = guest;
        this.room = room;
        this.nights = nights;
    }

    int charge() {
        return nights * room.rate();
    }

    String invoiceLine() {
        return guest.name() + " kamar " + room.number() + " (" + room.typeName() + ") Rp" + charge();
    }
}
