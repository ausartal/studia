public class Booking {
    Guest guest;
    Room room;
    int nights;

    Booking(Guest guest, Room room, int nights) {
        this.guest = guest;
        this.room = room;
        this.nights = nights;
    }
}
