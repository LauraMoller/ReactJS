export default function Card(props) {
    return (
        <div className="card">
            <p>Curso: {props.curso}</p>
            <p>{props.descricao}</p>
            <p>Valor: R$ {props.valor}</p>
        </div>
    );
}