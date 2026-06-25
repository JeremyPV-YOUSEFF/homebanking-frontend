import { useNavigate } from 'react-router-dom'
import {
  CreditCard, Wallet, PiggyBank, Send, Smartphone, ShieldCheck,
  TrendingUp, Clock, MapPin, ArrowRight, Lock, BadgePercent, Briefcase,
} from 'lucide-react'
import PublicHeader from '../components/layout/PublicHeader.jsx'
import PublicFooter from '../components/layout/PublicFooter.jsx'

// Productos destacados (estilo marketero, referencia: portales de banca peruana).
const PRODUCTOS = [
  { icon: PiggyBank, color: '#e2132b', titulo: 'Cuenta de Ahorros', desc: 'Maneja tu dinero sin costo de mantenimiento y gana intereses todos los días.' },
  { icon: Wallet, color: '#00a9a5', titulo: 'Cuenta Sueldo', desc: 'Recibe tu sueldo, retira sin comisiones y accede a beneficios exclusivos.' },
  { icon: BadgePercent, color: '#8e24aa', titulo: 'Crédito de Consumo', desc: 'El efectivo que necesitas con tasas preferenciales y cuotas a tu medida.' },
  { icon: Briefcase, color: '#f7941e', titulo: 'Crédito Microempresa', desc: 'Impulsa tu negocio con financiamiento ágil pensado para emprendedores.' },
  { icon: Send, color: '#4caf50', titulo: 'Transferencias', desc: 'Mueve tu dinero entre tus cuentas al instante, las 24 horas del día.' },
  { icon: CreditCard, color: '#e6398b', titulo: 'Tarjeta de Débito', desc: 'Paga y compra en todo el país, en tiendas y por internet, con total seguridad.' },
]

const BENEFICIOS = [
  { icon: Smartphone, titulo: '100% Digital', desc: 'Abre productos y opera desde tu celular, sin ir a una agencia.' },
  { icon: ShieldCheck, titulo: 'Seguro y protegido', desc: 'Tus operaciones viajan cifradas y bajo supervisión de la SBS.' },
  { icon: Clock, titulo: 'Disponible 24/7', desc: 'Consulta saldos, paga cuotas y transfiere a cualquier hora.' },
  { icon: MapPin, titulo: 'Cobertura nacional', desc: 'Presencia en todo el país, inspirados en la fuerza de los Andes.' },
]

export default function LandingPage() {
  const navigate = useNavigate()

  return (
  <div className="font-montserrat">
    <PublicHeader />

    {/* HERO */}
    <section
      className="relative min-h-[600px] flex items-center"
      style={{
        backgroundImage: "url('/assets/img1.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>

      <div className="relative z-10 px-main text-white max-w-6xl">
     

        <h1 className="text-6xl font-bold leading-tight mb-6">
          Tu banco digital,
          <br />
          inspirado en los Andes
        </h1>

        <p className="text-lg mb-8">
          Abre tu cuenta, paga tus créditos y transfiere tu dinero en minutos.
          Todo desde tu Banca por Internet, con la seguridad que mereces.
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => navigate('/login')}
            className="bg-card hover:bg-card4 px-8 py-3 rounded-lg flex items-center gap-2 font-semibold"
          >
            <Lock size={18} />
            Ingresar a mi banca
          </button>

          <a
            href="#productos"
            className="border border-white px-8 py-3 rounded-lg flex items-center gap-2 font-semibold hover:bg-white hover:text-main transition"
          >
            Conoce nuestros productos
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>

    {/* ACCESOS RAPIDOS */}
    <section className="px-main py-10">
      <div className="grid grid-cols-4 gap-6">
        <button
          onClick={() => navigate('/login')}
          className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-xl"
        >
          <Wallet size={30} className="text-main" />
          <span>Abrir cuenta</span>
        </button>

        <button
          onClick={() => navigate('/login')}
          className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-xl"
        >
          <BadgePercent size={30} className="text-main" />
          <span>Solicitar crédito</span>
        </button>

        <button
          onClick={() => navigate('/login')}
          className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-xl"
        >
          <Send size={30} className="text-main" />
          <span>Transferir</span>
        </button>

        <button
          onClick={() => navigate('/login')}
          className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-xl"
        >
          <CreditCard size={30} className="text-main" />
          <span>Pagar cuota</span>
        </button>
      </div>
    </section>

    {/* PRODUCTOS */}
    <section id="productos" className="px-main py-20 bg-slate-50">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-letter">
          Productos para ti
        </h2>

        <p className="mt-4 text-slate-500">
          Soluciones financieras simples y digitales para cada momento de tu vida.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {PRODUCTOS.map((p) => {
          const Icon = p.icon

          return (
            <article
              key={p.titulo}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center mb-5"
                style={{
                  backgroundColor: `${p.color}20`,
                  color: p.color,
                }}
              >
                <Icon size={28} />
              </div>

              <h3 className="font-bold text-xl text-letter mb-3">
                {p.titulo}
              </h3>

              <p className="text-slate-500 mb-6">
                {p.desc}
              </p>

              <button
                onClick={() => navigate('/login')}
                className="text-main font-semibold flex items-center gap-2"
              >
                Conócelo
                <ArrowRight size={16} />
              </button>
            </article>
          )
        })}
      </div>
    </section>

    {/* PROMOCION */}
    <section className="bg-main text-white py-20">
      <div className="px-main flex justify-between items-center">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={18} />
            <span>Producto Digital</span>
          </div>

          <h2 className="text-4xl font-bold mb-5">
            Solicita tu crédito 100% en línea
          </h2>

          <p>
            Sin papeleos ni colas. Pide tu crédito de consumo o microempresa
            desde tu Banca por Internet.
          </p>
        </div>

        <button
          onClick={() => navigate('/login')}
          className="bg-card hover:bg-card4 px-8 py-3 rounded-lg flex items-center gap-2"
        >
          Solicitar ahora
          <ArrowRight size={18} />
        </button>
      </div>
    </section>

    {/* BENEFICIOS */}
    <section id="beneficios" className="px-main py-20">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-letter">
          ¿Por qué Banco Andino?
        </h2>

        <p className="mt-4 text-slate-500">
          Una banca cercana, segura y hecha para el Perú.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-8">
        {BENEFICIOS.map((b) => {
          const Icon = b.icon

          return (
            <div
              key={b.titulo}
              className="bg-white p-8 rounded-2xl shadow-md text-center"
            >
              <div className="flex justify-center mb-5 text-main">
                <Icon size={36} />
              </div>

              <h3 className="font-bold text-xl mb-3">
                {b.titulo}
              </h3>

              <p className="text-slate-500">
                {b.desc}
              </p>
            </div>
          )
        })}
      </div>
    </section>

    <PublicFooter />
  </div>
)
}
