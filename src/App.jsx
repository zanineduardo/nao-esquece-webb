import './App.css'
import LembreteCard from './components/LembreteCard'
export default function App() {
  return (
    <main>
      <h1>Não Esquece!</h1>
      <p>Meus lembretes</p>
      <LembreteCard
        titulo="Revisar Git"
        prioridade="ALTA"
        status="PENDENTE" />
      <LembreteCard
        titulo="Estudar React"
        prioridade="MEDIA"
        status="CONCLUIDO" />
        <span className="badge badge-primary">
        daisyUI ativo
        </span>
    </main>
     )
   }