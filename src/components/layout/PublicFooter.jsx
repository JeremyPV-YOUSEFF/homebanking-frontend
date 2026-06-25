import {
  Facebook,
  Instagram,
  Twitter,
  Phone,
  Mail,
  MapPin
} from 'lucide-react'

const COLS = [
  {
    title: 'Productos',
    links: [
      'Cuenta de Ahorros',
      'Cuenta Sueldo',
      'Crédito de Consumo',
      'Crédito Microempresa',
      'Tarjeta de Débito'
    ]
  },
  {
    title: 'Banco Andino',
    links: [
      'Nosotros',
      'Trabaja con nosotros',
      'Memoria anual',
      'Sostenibilidad',
      'Sala de prensa'
    ]
  },
  {
    title: 'Ayuda y Contacto',
    links: [
      'Centro de ayuda',
      'Ubícanos',
      'Reclamos',
      'Transparencia',
      'Tasas y tarifas'
    ]
  }
]

export default function PublicFooter() {
  return (
    <footer className="border-t border-secondary">

      {/* APP */}
      <section className="px-main py-10 flex justify-between items-center">

        <div className="flex items-center gap-4">

          <img
            src="/assets/logo2.png"
            alt="Banco Andino"
            className="h-20"
          />

          <div>
            <h2 className="text-4xl font-bold text-main">
              Interbank
            </h2>

            <p className="text-letter">
              Todas las operaciones desde tu celular
            </p>
          </div>

        </div>

        <div className="flex gap-4">

          <img
            src="https://interbank.pe/documents/20124/147356/pic-badge-apple%402x.png/38a363a8-7b94-c55b-8923-2e677b372a52?t=1636739163881"
            alt="App Store"
            className="h-10 cursor-pointer"
          />

          <img
            src="https://interbank.pe/documents/20124/147356/pic-badge-apple%402x.png/38a363a8-7b94-c55b-8923-2e677b372a52?t=1636739163881"
            alt="Google Play"
            className="h-10 cursor-pointer"
          />

          <img
            src="https://interbank.pe/documents/20124/147356/pic-badge-apple%402x.png/38a363a8-7b94-c55b-8923-2e677b372a52?t=1636739163881"
            alt="App Gallery"
            className="h-10 cursor-pointer"
          />

        </div>

      </section>

      {/* COLUMNAS */}
      <section className="border-t border-b border-secondary px-main py-10 grid grid-cols-4">

        {COLS.map((col) => (
          <div
            key={col.title}
            className="flex flex-col gap-y-5"
          >
            <h3 className="font-bold text-main text-xl">
              {col.title}
            </h3>

            {col.links.map((link) => (
              <a
                key={link}
                href="#"
                className="text-letter hover:text-card transition"
              >
                {link}
              </a>
            ))}
          </div>
        ))}

        {/* CONTACTO */}
        <div className="flex flex-col gap-y-5">

          <h3 className="font-bold text-main text-xl">
            Contáctanos
          </h3>

          <p className="text-letter">
            Atención por WhatsApp las 24 horas
          </p>

          <div className="flex items-center">
            <Phone
              size={32}
              className="text-card mr-4"
            />

            <span className="font-bold text-2xl text-main">
              (01) 311-9000
            </span>
          </div>

          <div className="flex items-center gap-2 text-letter">
            <Mail size={18} />
            contacto@bancoandino.pe
          </div>

          <div className="flex items-center gap-2 text-letter">
            <MapPin size={18} />
            Av. Los Andes 123, Lima
          </div>

        </div>

      </section>

      {/* PARTE INFERIOR */}
      <section className="grid grid-cols-5">

        {/* DATOS */}
        <div className="col-span-3 py-8">

          <div className="px-main text-letter">

            <p>
              © Copyright 2026 - Todos los derechos reservados
            </p>

            <p>
              Interbank
            </p>

            <p>
              Av. Los Andes 123, Lima, Perú
            </p>

            <p>
              RUC: 20100053455
            </p>

          </div>

        </div>

        {/* REDES */}
        <div className="col-span-1 border-r border-l border-secondary py-8 flex justify-evenly items-center">

          <Facebook
            size={30}
            className="cursor-pointer hover:text-card"
          />

          <Twitter
            size={30}
            className="cursor-pointer hover:text-card"
          />

          <Instagram
            size={30}
            className="cursor-pointer hover:text-card"
          />

        </div>

        {/* SELLOS */}
        <div className="col-span-1 flex items-center justify-center gap-3">

          <img
            src="https://content-us-2.content-cms.com/9b3f67ef-5a9f-4acc-8ce8-bcc27fa681c7/dxdam/4f/4fc07581-1426-434a-be78-b173c08ef5fc/libro-reclamo%402x_edit.jpg"
            alt="Libro de Reclamaciones"
            className="h-20"
          />

          <img
            src="https://interbank.pe/documents/20124/147356/compromiso%402x.png/647a0455-26f8-049b-8bcc-408cfebd495e?t=1636742119438"
            alt="Compromiso"
            className="h-20"
          />

        </div>

      </section>

    </footer>
  )
}