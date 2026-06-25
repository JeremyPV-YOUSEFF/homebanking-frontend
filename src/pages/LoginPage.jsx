import { useState, useEffect } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import {
  CreditCard,
  Fingerprint,
  LogIn,
  ArrowLeft
} from 'lucide-react'

import { useHBAuth } from '../hooks/useHBAuth.js'
import { extractError } from '../utils/format.js'
import Alert from '../components/ui/Alert.jsx'

export default function LoginPage() {
  const { login, isAuthenticated } = useHBAuth()

  const navigate = useNavigate()
  const location = useLocation()

  const [tarjeta, setTarjeta] = useState(
    location.state?.tarjeta || ''
  )

  const [dni, setDni] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/inicio', { replace: true })
    }
  }, [isAuthenticated, navigate])

  const onSubmit = async (e) => {
    e.preventDefault()

    setError(null)

    if (!/^\d{8}$/.test(dni.trim())) {
      setError('Ingresa un DNI válido de 8 dígitos.')
      return
    }

    setLoading(true)

    try {
      await login(tarjeta.trim(), password)

      navigate('/inicio', {
        replace: true
      })
    } catch (err) {
      setError(
        extractError(
          err,
          'No se pudo iniciar sesión.'
        )
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/assets/bg.png')"
      }}
    >

      <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-10">

        {/* LOGO */}
        <div className="flex justify-center mb-8">
          <img
            src="/assets/logo.png"
            alt="Banco Andino"
            className="h-12"
          />
        </div>

        <p className="text-center text-slate-500 text-sm mb-8">
          Ingresa con tu tarjeta de ahorros
        </p>

        <Alert tipo="error">
          {error}
        </Alert>

        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-y-10"
        >

          {/* TARJETA */}
          <label className="flex gap-x-4 justify-between items-start">

            <div className="flex gap-4 items-center text-sm border-b border-slate-400 pb-2">
              <CreditCard size={16} />
              <h4>Tarjeta</h4>
            </div>

            <div className="flex-1">

              <input
                id="tarjeta"
                type="text"
                placeholder="Número de tarjeta"
                autoComplete="username"
                value={tarjeta}
                onChange={(e) =>
                  setTarjeta(e.target.value)
                }
                required
                className="outline-none border-b w-full border-slate-400 text-sm py-2"
              />

            </div>

          </label>

          {/* DNI */}
          <label className="flex gap-x-4 justify-between items-start">

            <div className="flex gap-4 items-center text-sm border-b border-slate-400 pb-2">
              <Fingerprint size={16} />
              <h4>DNI</h4>
            </div>

            <div className="flex-1">

              <input
                id="dni"
                type="text"
                placeholder="Número de documento"
                inputMode="numeric"
                maxLength={8}
                value={dni}
                onChange={(e) =>
                  setDni(
                    e.target.value.replace(/\D/g, '')
                  )
                }
                required
                className="outline-none border-b w-full border-slate-400 text-sm py-2"
              />

            </div>

          </label>

          {/* CONTRASEÑA */}
          <label>

            <input
              id="password"
              type="password"
              placeholder="Contraseña"
              autoComplete="current-password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              required
              className="outline-none border-b w-full border-slate-400 text-sm py-2"
            />

          </label>

          {/* RECORDAR */}
          <label className="flex items-center gap-3">

            <input
              type="checkbox"
              className="cursor-pointer"
            />

            <span className="text-sm text-letter">
              Recordar documento
            </span>

          </label>

          {/* BOTON */}
          <div className="flex justify-center">

            <button
              type="submit"
              disabled={loading}
              className="bg-main hover:bg-secondary text-white uppercase py-3 px-10 rounded-lg text-sm font-semibold flex items-center gap-2 transition"
            >
              <LogIn size={18} />

              {loading
                ? 'Ingresando...'
                : 'Ingresar'}
            </button>

          </div>

        </form>

        {/* DEMO */}
        <p className="text-center text-xs text-slate-500 mt-8">
          Prueba:
          <strong> cli000001 </strong>
          · DNI
          <strong> 12345678 </strong>
          · clave
          <strong> demo1234</strong>
        </p>

        {/* VOLVER */}
        <div className="text-center mt-6">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-main"
          >
            <ArrowLeft size={15} />
            Volver al inicio
          </Link>

        </div>

      </div>

    </div>
  )
}