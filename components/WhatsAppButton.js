
function WhatsAppButton() {
  const phone = '5491158588428';

  const message =
    'Hola, quisiera consultar por los cursos de inglés y las inscripciones 2027';

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Contactar por WhatsApp"
      title="¡Escribinos por WhatsApp!"
    >
      <svg
        viewBox="0 0 32 32"
        width="32"
        height="32"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16 .5C7.45.5.5 7.45.5 16c0 2.73.72 5.41 2.08 7.76L.5 31.5l7.95-2.08A15.43 15.43 0 0 0 16 31.5c8.55 0 15.5-6.95 15.5-15.5S24.55.5 16 .5zm0 28.4c-2.36 0-4.68-.64-6.7-1.86l-.48-.29-4.72 1.24 1.26-4.6-.31-.5A12.85 12.85 0 1 1 16 28.9zm7.05-9.62c-.39-.2-2.3-1.13-2.66-1.26-.36-.13-.62-.2-.88.2-.26.39-1.01 1.26-1.24 1.52-.23.26-.46.29-.85.1-.39-.2-1.64-.61-3.12-1.94-1.15-1.03-1.93-2.3-2.16-2.69-.23-.39-.02-.6.17-.79.18-.18.39-.46.59-.69.2-.23.26-.39.39-.65.13-.26.07-.49-.03-.69-.1-.2-.88-2.12-1.2-2.9-.32-.76-.64-.66-.88-.67l-.75-.01c-.26 0-.69.1-1.05.49-.36.39-1.38 1.35-1.38 3.29s1.41 3.81 1.61 4.07c.2.26 2.77 4.23 6.71 5.93.94.41 1.67.65 2.24.83.94.3 1.79.26 2.46.16.75-.11 2.3-.94 2.63-1.85.33-.91.33-1.69.23-1.85-.1-.16-.36-.26-.75-.46z" />
      </svg>
    </a>
  );
}

export default WhatsAppButton;
