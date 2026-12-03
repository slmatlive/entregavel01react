export default function Lista({ itens }) {
  return <ul>{itens.map((item) => <li key={item}>{item}</li>)}</ul>
}
