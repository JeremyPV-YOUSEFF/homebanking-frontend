import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, Menu } from 'lucide-react'

export default function PublicHeader() {
  const navigate = useNavigate()
  const [showLoginOptions, setShowLoginOptions] = useState(false)

  return (
    <header>
      {/* Franja superior */}
      <div className="bg-main px-main">
        <ul className="uppercase flex text-sm font-semibold text-white">
          <li className="bg-secondary px-3 py-2 cursor-pointer">
            Personas
          </li>
          <li className="px-3 py-2 cursor-pointer">
            Negocios
          </li>
          <li className="px-3 py-2 cursor-pointer">
            Empresas e Instituciones
          </li>
        </ul>
      </div>

      {/* Menú principal */}
      <div className="mx-main py-3">
        <div className="flex items-center justify-between uppercase text-sm text-letter font-semibold">

          {/* Logo */}
          <button
            className="pr-10"
            onClick={() => navigate('/')}
            aria-label="Banco Andino - Inicio"
          >
            <img
              src="/assets/logo.png"
              alt="Banco Andino"
              className="h-8 w-auto"
            />
          </button>

          {/* Navegación */}
          <div className="flex items-center">

            <button className="pr-5">
              Productos
            </button>

            <button className="pr-5">
              Promociones
            </button>

            <button className="pr-5">
              Zona Digital
            </button>

            <button className="pr-10">
              Ayuda y Contacto
            </button>

            {/* WhatsApp */}
            <button className="pr-5">
              <i className="fa-brands fa-whatsapp text-3xl"></i>
            </button>

            {/* Buscar */}
            <button className="pr-5">
              <i className="fa-solid fa-magnifying-glass text-2xl"></i>
            </button>

            {/* Abrir cuenta */}
            <button
              className="px-5 py-2 border rounded-md mr-4"
            >
              Abre tu Cuenta
            </button>

            {/* Dropdown banca por internet */}
            <div className="relative">

              <button
                className="flex items-center gap-2 px-5 py-2 bg-blue-700 text-white rounded-md"
                onClick={() =>
                  setShowLoginOptions(!showLoginOptions)
                }
              >
                <Lock size={16} />
                Banca por Internet
              </button>

              {showLoginOptions && (
                <div className="absolute border w-full bg-white z-50 top-full mt-1 font-semibold">

                  <button
                    onClick={() => navigate('/login')}
                    className="block w-full text-left px-5 py-4 border-b hover:text-card"
                  >
                    Persona
                  </button>

                  <button
                    onClick={() => navigate('/login')}
                    className="block w-full text-left px-5 py-4 hover:text-card"
                  >
                    Empresa
                  </button>

                </div>
              )}

            </div>

            {/* Menú móvil */}
            <button
              className="ml-4"
              aria-label="Menú"
              onClick={() => navigate('/login')}
            >
              <Menu size={22} />
            </button>

          </div>

        </div>
      </div>
    </header>
  )
}