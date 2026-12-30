const root = document.documentElement;
const language = document.querySelector('#language');
const navigation = document.querySelector('#navigation');
const menu = document.querySelector('.menu');
const gallery = document.querySelector('#gallery');
const galleryButtons = [...document.querySelectorAll('[data-gallery]')];
const application = document.querySelector('#apply');
const applicationTitle = document.querySelector('#apply-title');
const intake = document.querySelector('#intake');
const selectedPackage = document.querySelector('#package');
const callDate = document.querySelector('#call-date');
const callTime = document.querySelector('#call-time');
const send = document.querySelector('#send');
const fallback = document.querySelector('#fallback');
const nativeSend = document.querySelector('#native-send');
const formStatus = document.querySelector('#form-status');
const impact = document.querySelector('#impact');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const formEndpoint = 'https://formsubmit.co/ajax/mouhibarai@gmail.com';
const whatsapp = 'https://wa.me/21624932259';
const messages = {
  sending: ['Sending your application…', 'جارٍ إرسال طلبك…'],
  sent: ['Application sent. Mouhib will get in touch on WhatsApp.', 'تم إرسال طلبك. سيتواصل معك مهيب عبر واتساب.'],
  failed: ['We couldn’t confirm delivery. Your answers are still here. Use the FormSubmit page below if you need to send them again.', 'لم نتمكّن من تأكيد الإرسال. إجاباتك ما زالت هنا. استخدم صفحة FormSubmit أدناه إذا أردت إعادة الإرسال.'],
  date: ['Choose a date for your preferred call.', 'اختر تاريخ المكالمة المفضّل.'],
  time: ['Choose a start time for your preferred call.', 'اختر وقت بدء المكالمة المفضّل.'],
  call: ['Hi Mouhib, I’d like to book a free 15-minute coaching call.', 'مرحبًا مهيب، أودّ حجز مكالمة تدريب مجانية لمدة 15 دقيقة.'],
  slot: ['My preferred slot (Tunisia time):', 'موعدي المفضّل (بتوقيت تونس):'],
};
const translations = [
  ['[data-ar]', null, 'ar'],
  ['[data-label-ar]', 'aria-label', 'labelAr'],
  ['[data-alt-ar]', 'alt', 'altAr'],
  ['[data-placeholder-ar]', 'placeholder', 'placeholderAr'],
].flatMap(([selector, attribute, key]) => [...document.querySelectorAll(selector)].map((element) => ({
  element, attribute, english: attribute ? element.getAttribute(attribute) : element.textContent, arabic: element.dataset[key],
})));

let arabic = false;
let status = '';
let booking = false;
try { arabic = localStorage.getItem('mouhib-language') === 'ar'; } catch {}

function localize(key) {
  return messages[key][arabic ? 1 : 0];
}

function updateWhatsApp() {
  const slot = callDate.value && callTime.value ? `\n${localize('slot')} ${callDate.value} ${callTime.value}` : '';
  for (const link of document.querySelectorAll('[data-wa]')) {
    link.href = link.dataset.wa === 'call' ? `${whatsapp}?text=${encodeURIComponent(localize('call') + slot)}` : whatsapp;
  }
}

function updateGallery() {
  const offset = gallery.scrollLeft;
  const limit = Math.max(0, gallery.scrollWidth - gallery.clientWidth);
  const left = arabic ? -limit : 0;
  const right = arabic ? 0 : limit;
  galleryButtons[0].disabled = offset <= left + 2;
  galleryButtons[1].disabled = offset >= right - 2;
}

function setStatus(next) {
  status = next;
  formStatus.hidden = !status;
  formStatus.textContent = status ? localize(status) : '';
}

function updateSlot() {
  callDate.required = Boolean(callTime.value);
  callTime.required = Boolean(callDate.value);
  callDate.setCustomValidity(callTime.value && !callDate.value ? localize('date') : '');
  callTime.setCustomValidity(callDate.value && !callTime.value ? localize('time') : '');
  updateWhatsApp();
}

function renderLanguage() {
  root.lang = arabic ? 'ar' : 'en';
  root.dir = arabic ? 'rtl' : 'ltr';
  for (const { element, attribute, english, arabic: translated } of translations) {
    const value = arabic ? translated : english;
    if (attribute) element.setAttribute(attribute, value);
    else element.textContent = value;
  }
  language.textContent = arabic ? 'EN' : 'العربية';
  language.lang = arabic ? 'en' : 'ar';
  language.setAttribute('aria-label', arabic ? 'Switch to English' : 'التبديل إلى العربية');
  gallery.scrollTo({ left: 0, behavior: 'instant' });
  updateGallery();
  updateSlot();
  setStatus(status);
}

language.addEventListener('click', () => {
  arabic = !arabic;
  try { localStorage.setItem('mouhib-language', arabic ? 'ar' : 'en'); } catch {}
  renderLanguage();
});

function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}

menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navigation.addEventListener('click', (event) => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

for (const button of galleryButtons) {
  button.addEventListener('click', () => {
    const gap = parseFloat(getComputedStyle(gallery).columnGap) || 0;
    const step = gallery.firstElementChild.getBoundingClientRect().width + gap;
    gallery.scrollBy({ left: Number(button.dataset.gallery) * step, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  });
}
gallery.addEventListener('scroll', updateGallery, { passive: true });
new ResizeObserver(updateGallery).observe(gallery);

function revealApplication() {
  if (location.hash !== '#apply') history.pushState(null, '', '#apply');
  application.scrollIntoView({ behavior: 'instant' });
  applicationTitle.focus({ preventScroll: true });
}

for (const link of document.querySelectorAll('[data-package]')) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectedPackage.value = link.dataset.package;
    if (booking) return;
    if (reduceMotion.matches) {
      revealApplication();
      return;
    }
    booking = true;
    impact.hidden = false;
    setTimeout(revealApplication, 410);
    setTimeout(() => {
      impact.hidden = true;
      booking = false;
    }, 960);
  });
}

const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Africa/Tunis', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
callDate.min = today;
callDate.addEventListener('input', updateSlot);
callTime.addEventListener('input', updateSlot);

intake.addEventListener('submit', async (event) => {
  if (event.submitter === nativeSend) return;
  event.preventDefault();
  if (send.disabled) return;
  send.disabled = true;
  fallback.hidden = true;
  setStatus('sending');
  try {
    const response = await fetch(formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(intake))),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok || ![true, 'true'].includes(result.success)) throw new Error('Submission not confirmed');
    intake.reset();
    updateSlot();
    setStatus('sent');
  } catch {
    setStatus('failed');
    fallback.hidden = false;
  } finally {
    send.disabled = false;
  }
});

const iron = [...document.querySelectorAll('.iron')];
let parallaxFrame = 0;

function updateIron() {
  parallaxFrame = 0;
  if (reduceMotion.matches) return;
  for (const item of iron) {
    const section = item.parentElement.getBoundingClientRect();
    if (section.bottom < 0 || section.top > innerHeight) continue;
    const progress = (innerHeight - section.top) / (innerHeight + section.height) - 0.5;
    const shift = parseFloat(item.style.getPropertyValue('--shift'));
    item.style.setProperty('--parallax', `${progress * shift}px`);
  }
}

function scheduleIron() {
  if (!parallaxFrame) parallaxFrame = requestAnimationFrame(updateIron);
}

addEventListener('scroll', scheduleIron, { passive: true });
addEventListener('resize', scheduleIron);
reduceMotion.addEventListener('change', scheduleIron);
renderLanguage();
updateIron();
