import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Lista from './components/Lista'

const leituras = [
  { id: 'conto', titulo: 'Ler um conto', categoria: 'Narrativa', descricao: 'Escolha uma cena curta. Observe quem narra e o que muda entre a primeira e a última frase.' },
  { id: 'poema', titulo: 'Ouvir um poema', categoria: 'Poesia', descricao: 'Leia em voz alta. Marque uma pausa, um som ou uma imagem que mereça uma segunda leitura.' },
  { id: 'cronica', titulo: 'Conversar sobre uma crônica', categoria: 'Cotidiano', descricao: 'Identifique o detalhe do dia a dia que chamou a atenção de quem escreveu.' },
]
const roteiro = ['Apresente o texto escolhido.', 'Leia o trecho em voz alta.', 'Convide outra pessoa a compartilhar sua interpretação.']

export default function App() {
  return (
    <>
      <Header titulo="Estante de leituras" />
      <main>
        <section className="grade" aria-label="Propostas de leitura">
          {leituras.map((leitura) => <Card key={leitura.id} {...leitura} />)}
        </section>
        <section className="roteiro">
          <h2>Roteiro para a roda</h2>
          <Lista itens={roteiro} />
        </section>
      </main>
      <Footer>Estante de leituras · Caderno do clube de leitura</Footer>
    </>
  )
}
