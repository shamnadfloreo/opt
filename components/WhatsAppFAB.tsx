import { FLOREO_CONTACT } from '@/lib/trainings-data';

export function WhatsAppFAB() {
  const whatsappNumber = FLOREO_CONTACT.phone.replace(/\D/g, '');
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hello Floreo Trainings, I would like to know more about your programmes.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp (${FLOREO_CONTACT.phone})`}
      title='Hello Floreo Trainings, I would like to know more about your programmes.'
      className="fixed bottom-6 right-6 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-prime-gray"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7 fill-current"
        aria-hidden="true"
      >
        <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.35.614 4.645 1.78 6.667L2.56 29.55l7.04-1.845A13.27 13.27 0 0 0 16.002 29.333c7.36 0 13.333-5.973 13.333-13.333S23.362 2.667 16.002 2.667zm0 24.444a11.06 11.06 0 0 1-5.635-1.545l-.404-.24-4.178 1.095 1.115-4.072-.263-.419A11.06 11.06 0 0 1 4.89 16c0-6.128 4.985-11.111 11.112-11.111 6.127 0 11.111 4.983 11.111 11.111 0 6.127-4.984 11.111-11.111 11.111zm6.094-8.32c-.334-.167-1.976-.975-2.282-1.086-.306-.112-.529-.167-.752.167-.223.334-.863 1.086-1.058 1.309-.195.223-.39.25-.724.083-.334-.167-1.41-.52-2.685-1.656-.993-.885-1.663-1.978-1.858-2.312-.195-.334-.021-.515.146-.681.15-.15.334-.39.501-.585.167-.195.223-.334.334-.557.112-.223.056-.418-.028-.585-.083-.167-.752-1.811-1.03-2.48-.271-.651-.547-.563-.752-.573l-.64-.011c-.223 0-.585.083-.891.418-.306.334-1.169 1.142-1.169 2.785 0 1.644 1.197 3.232 1.364 3.455.167.223 2.355 3.597 5.706 5.043.797.344 1.419.55 1.904.704.8.254 1.529.218 2.104.132.642-.096 1.976-.808 2.254-1.588.279-.78.279-1.449.195-1.588-.083-.139-.306-.223-.64-.39z" />
      </svg>
    </a>
  );
}
