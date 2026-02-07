
import Card from '../componentes/Card';
import { useState } from 'react'
import { Link } from 'react-router-dom';

export default function Home() {


    const [card, setCard] = useState({
        curso: '',
        descricao: '',
        valor: ''
    })

    const [cards, setCards] = useState([])

    function handleCard(e) {
        const name = e.target.name
        const value = e.target.value
        setCard(values => ({ ...values, [name]: value }))
    }

    function salvar() {
        if (!card.curso.trim() || !card.descricao.trim() || !card.valor.trim()) {
            alert("Por favor, preencha todos os campos antes de salvar!");
            return;
        }

        setCards((prev) => ([...prev, card]))
        setCard({ curso: '', descricao: '', valor: '' })
    }
    return (
        <>
            <div className='container mt-4'>
                <h2 className='m-3 p-3'>Cadastro de Cursos</h2>
                <div className='mb-3'>
                    <label className="form-label">Informe o Título do Curso</label>
                    <input
                        name='curso'
                        type='text' className="form-control"
                        value={card.curso}
                        onChange={handleCard}
                        required
                    />
                    <label className="form-label">Informe descrição</label>
                    <input
                        name='descricao'
                        type='text' className="form-control"
                        value={card.descricao}
                        onChange={handleCard}
                        required
                    />
                    <label className="form-label">Informe valor</label>
                    <input
                        name='valor'
                        type='text' className="form-control"
                        value={card.valor}
                        onChange={handleCard}
                        required
                    />
                </div>
                <button className='btn btn-primary mt-3' onClick={salvar}>Salvar Curso</button>

                <hr />
                <div>
                    {cards.map((card, index) => (
                        <Link to={`/detalhes/${index}`} state={{ card }} key={index}>
                            <Card curso={card.curso} descricao={card.descricao} valor={card.valor} />
                        </Link>
                    ))}
                </div>
            </div></>
    );
}
