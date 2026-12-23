import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildBookingMessage,
  buildQuickServiceMessage,
  buildWhatsAppUrl,
  normalizeIndonesianPhone,
  validateBookingInput,
} from './booking';
import { countFaqsByCategory, filterArticles, filterFaqs } from './filters';
import { ARTICLES, FAQS, SERVICES } from '../data/content';

test('normalizes Indonesian phone number correctly for WhatsApp', () => {
  assert.equal(normalizeIndonesianPhone('081401610376'), '6281401610376');
  assert.equal(normalizeIndonesianPhone('0814-0161-0376'), '6281401610376');
  assert.equal(normalizeIndonesianPhone('+62 814 0161 0376'), '6281401610376');
});

test('exposes all 5 requested massage services without public prices', () => {
  assert.equal(SERVICES.length, 5);
  assert.ok(SERVICES.every((service) => !('prices' in service)));
});

test('validates required booking fields and scheduled time condition', () => {
  const invalid = validateBookingInput(
    {
      customerName: 'A',
      serviceId: '',
      duration: 90,
      areaId: '',
      address: 'Jl',
      scheduleType: 'scheduled',
      preferredTime: '',
      requestPhoto: true,
      notes: '',
    },
    'id'
  );
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.customerName);
  assert.ok(invalid.errors.serviceId);
  assert.ok(invalid.errors.areaId);
  assert.ok(invalid.errors.address);
  assert.ok(invalid.errors.preferredTime);

  const valid = validateBookingInput(
    {
      customerName: 'Budi Santoso',
      serviceId: 'body-massage',
      duration: 90,
      areaId: 'jakarta-selatan',
      address: 'Hotel Kemang Suite 402',
      scheduleType: 'now',
      preferredTime: '',
      requestPhoto: true,
      notes: 'Tekanan sedang',
    },
    'id'
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('builds encoded WhatsApp URL with complete bilingual booking summary', () => {
  const messageId = buildBookingMessage(
    {
      customerName: 'Rina',
      serviceId: 'body-massage-scrub',
      duration: 120,
      areaId: 'jakarta-pusat',
      address: 'Menteng Residence 12',
      scheduleType: 'now',
      preferredTime: '',
      requestPhoto: true,
      notes: '',
    },
    'Body Massage & Scrub',
    'Jakarta Pusat',
    'id'
  );
  const url = buildWhatsAppUrl(messageId, '081401610376');
  assert.ok(url.startsWith('https://wa.me/6281401610376?text='));
  assert.ok(messageId.includes('Gratis untuk wilayah layanan'));
  assert.ok(!messageId.includes('Rp '));
  assert.ok(messageId.includes('katalog foto'));

  const quickEn = buildQuickServiceMessage('Body Massage', 90, 'South Jakarta', 'en');
  assert.ok(quickEn.includes('South Jakarta'));
  assert.ok(quickEn.includes('90 minutes'));
});

test('filters exactly 10 editorial articles cleanly by category', () => {
  assert.equal(ARTICLES.length, 10);
  assert.equal(filterArticles(ARTICLES, 'all').length, 10);
  const wellness = filterArticles(ARTICLES, 'wellness');
  assert.ok(wellness.length > 0);
  assert.ok(wellness.every((a) => a.category === 'wellness'));
});

test('searches and categorizes interactive FAQs accurately in both languages', () => {
  const counts = countFaqsByCategory(FAQS);
  assert.equal(counts.all, FAQS.length);
  assert.equal(counts.booking + counts.services + counts.coverage + counts.privacy, FAQS.length);

  const transportResultsId = filterFaqs(FAQS, 'transportasi', 'all', 'id');
  assert.ok(transportResultsId.length >= 1);

  const photoResultsEn = filterFaqs(FAQS, 'photo', 'booking', 'en');
  assert.ok(photoResultsEn.length >= 1);

  const emptyResults = filterFaqs(FAQS, 'xyznonexistentterm123', 'all', 'id');
  assert.equal(emptyResults.length, 0);
});
