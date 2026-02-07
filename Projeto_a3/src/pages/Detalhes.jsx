import { useParams, useLocation, Link } from 'react-router-dom';

export default function Detalhes() {
    const { id } = useParams(); 
    const location = useLocation();
    const curso = location.state?.card; 

    return (
        <div className="container mt-4">
            <h2>Detalhes do Curso</h2>
            <div className="card p-4">
                <h3>{curso.curso}</h3>
                <p>{curso.descricao}</p>
                <p>R$ {curso.valor}</p>
                <Link className="btn btn-secondary mt-3" to="/">
                    Voltar para Home
                </Link>
            </div>
        </div>
    );
}