import { useState, type FormEvent} from 'react'
import './App.css'
import logoImg from './assets/logo.jpg'

/* 
  Formula: alcohol / gasoline
  If the result is > 0.7, it's better to use gasoline
*/

interface InfoProps{
  title: string;
  gasoline: string | number;
  etanol: string | number;
}

function App() {

  const [gasolineInput, setGasolineInput] = useState(0)
  const [etanolInput, setEtanolInput] = useState(0)
  const [info, setInfo] = useState<InfoProps>()
  
  function calculate(event: FormEvent) {
    event.preventDefault()

    let calculation = etanolInput / gasolineInput
    console.log(calculation)

    if(calculation > 0.7) {
      setInfo({
        title: 'Melhor usar Gasolina!',
        gasoline: formated(gasolineInput),
        etanol: formated(etanolInput)
      })
    } else {
      setInfo({
        title: 'Melhor usar Etanol!',
        gasoline: formated(gasolineInput),
        etanol: formated(etanolInput)
      })
    }

  }

  function formated(value: number) {
    let formatedValue = value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    })
    return formatedValue
  }

  return (
    <div>
      <main className='container'>
        <img 
        src={logoImg} 
        alt="Logo da Calculadora" 
        className='img-logo'
        />
        <h1 className='title'>Qual melhor opção?</h1>

        <form className='form' onSubmit={calculate}>
          <label>Etanol (preço por litro):</label>
          <input 
          className='input' 
          type='number' 
          placeholder='4,90'
          min='1'
          step='0.01'
          required
          value={etanolInput}
          onChange={e => setEtanolInput(Number(e.target.value))}
          />

          <label>Gasolina (preço por litro):</label>
          <input 
          className='input' 
          type='number' 
          placeholder='4,90'
          min='1'
          step='0.01'
          required
          value={gasolineInput}
          onChange={e => setGasolineInput(Number(e.target.value))}
          />

          <input className='button'type="submit" value='Calcular' />
        </form>

       {info && Object.keys(info).length > 0 && (
         <section className='result'>
          <h2 className='result-title'>{info.title}</h2>

          <span>Etanol {info.etanol}</span>
          <span>Gasolina {info.gasoline}</span>
        </section>
       )}


      </main>
    </div>
    
  )
}

export default App
