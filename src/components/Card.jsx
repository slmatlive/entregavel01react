export default function Card({ titulo, categoria, descricao }) {
  return (
    <article className="cartao">
      <p className="categoria">{categoria}</p>
      <h2>{titulo}</h2>
      <p>{descricao}</p>
    </article>
  )
}
