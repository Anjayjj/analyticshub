import { ConsultationWithRelations } from "./consultation-service";

export interface BookingProvider {
  getAvailability(typeId: string, date: Date): Promise<Array<{ start: Date; end: Date }>>;
  createBooking(consultationId: string, scheduledAt: Date, duration: number, timezone: string): Promise<{ meetingUrl?: string }>;
  cancelBooking(consultationId: string): Promise<void>;
  rescheduleBooking(consultationId: string, newScheduledAt: Date): Promise<{ meetingUrl?: string }>;
}

export class LocalBookingProvider implements BookingProvider {
  async getAvailability(typeId: string, date: Date): Promise<Array<{ start: Date; end: Date }>> {
    const slots: Array<{ start: Date; end: Date }> = [];
    const startHour = 9;
    const endHour = 17;
    const slotDuration = 30;

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += slotDuration) {
        const start = new Date(date);
        start.setHours(hour, minute, 0, 0);
        const end = new Date(start);
        end.setMinutes(end.getMinutes() + slotDuration);

        if (start > new Date()) {
          slots.push({ start, end });
        }
      }
    }

    return slots;
  }

  async createBooking(consultationId: string, scheduledAt: Date, duration: number, timezone: string): Promise<{ meetingUrl?: string }> {
    return {
      meetingUrl: `https://meet.example.com/${consultationId}`,
    };
  }

  async cancelBooking(consultationId: string): Promise<void> {
    return Promise.resolve();
  }

  async rescheduleBooking(consultationId: string, newScheduledAt: Date): Promise<{ meetingUrl?: string }> {
    return {
      meetingUrl: `https://meet.example.com/${consultationId}`,
    };
  }
}

export class BookingProviderFactory {
  static getProvider(): BookingProvider {
    return new LocalBookingProvider();
  }
}
