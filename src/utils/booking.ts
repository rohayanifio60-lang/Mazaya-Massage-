import { BookingInput, BookingValidationResult, DurationMinutes, Language } from '../types/mazaya';

export const WHATSAPP_NUMBER_LOCAL = '081401610376';
export const WHATSAPP_NUMBER_INTL = '6281401610376';

export function normalizeIndonesianPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return digits;
}

export function validateBookingInput(input: BookingInput, lang: Language): BookingValidationResult {
  const errors: BookingValidationResult['errors'] = {};

  if (!input.customerName.trim() || input.customerName.trim().length < 2) {
    errors.customerName =
      lang === 'id' ? 'Mohon masukkan nama Anda (minimal 2 huruf).' : 'Please enter your name (at least 2 characters).';
  }

  if (!input.serviceId.trim()) {
    errors.serviceId = lang === 'id' ? 'Pilih jenis layanan.' : 'Please select a service.';
  }

  if (!input.areaId.trim()) {
    errors.areaId = lang === 'id' ? 'Pilih wilayah Jakarta.' : 'Please select a Jakarta area.';
  }

  if (!input.address.trim() || input.address.trim().length < 5) {
    errors.address =
      lang === 'id'
        ? 'Masukkan alamat lengkap, nama hotel, atau apartemen.'
        : 'Please enter a full address, hotel, or apartment name.';
  }

  if (input.scheduleType === 'scheduled' && !input.preferredTime.trim()) {
    errors.preferredTime =
      lang === 'id' ? 'Tentukan jam atau jadwal yang diinginkan.' : 'Please specify your preferred time.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildBookingMessage(
  input: BookingInput,
  serviceName: string,
  areaName: string,
  lang: Language
): string {
  const trimmedName = input.customerName.trim();
  const trimmedAddress = input.address.trim();
  const trimmedTime = input.preferredTime.trim();
  const trimmedNotes = input.notes.trim();

  if (lang === 'en') {
    const lines = [
      'Hello Mazaya Massage, I would like to book an on-call session:',
      '',
      `Name: ${trimmedName}`,
      `Service: ${serviceName}`,
      `Duration: ${input.duration} minutes`,
      'Transportation: Free across service zones',
      `Area: ${areaName}`,
      `Location / Hotel: ${trimmedAddress}`,
      `Schedule: ${input.scheduleType === 'now' ? 'As soon as possible (Now)' : trimmedTime}`,
      `Therapist Photo Selection: ${input.requestPhoto ? 'Yes, please send available photos' : 'Flexible / Recommended'}`,
    ];
    if (trimmedNotes) {
      lines.push(`Notes: ${trimmedNotes}`);
    }
    return lines.join('\n');
  }

  const lines = [
    'Halo Mazaya Massage, saya ingin memesan layanan pijat panggilan:',
    '',
    `Nama: ${trimmedName}`,
    `Layanan: ${serviceName}`,
    `Durasi: ${input.duration} menit`,
    'Transportasi: Gratis untuk wilayah layanan',
    `Wilayah: ${areaName}`,
    `Alamat / Hotel: ${trimmedAddress}`,
    `Waktu: ${input.scheduleType === 'now' ? 'Secepatnya (Sekarang)' : trimmedTime}`,
    `Pilih Foto Terapis: ${input.requestPhoto ? 'Ya, mohon kirimkan katalog foto yang tersedia' : 'Bebas / Rekomendasi admin'}`,
  ];
  if (trimmedNotes) {
    lines.push(`Catatan: ${trimmedNotes}`);
  }
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string, phone: string = WHATSAPP_NUMBER_LOCAL): string {
  const normalized = normalizeIndonesianPhone(phone);
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function buildQuickServiceMessage(serviceName: string, duration: DurationMinutes, areaName: string | undefined, lang: Language): string {
  if (lang === 'en') {
    const areaPart = areaName ? ` in ${areaName}` : ' in Jakarta';
    return `Hello Mazaya Massage, I would like to book ${serviceName} (${duration} minutes)${areaPart}. Could you share available therapist photos and arrival time?`;
  }
  const areaPart = areaName ? ` di ${areaName}` : ' di Jakarta';
  return `Halo Mazaya Massage, saya ingin pesan layanan ${serviceName} (${duration} menit)${areaPart}. Mohon info ketersediaan foto terapis dan estimasi kedatangan.`;
}
