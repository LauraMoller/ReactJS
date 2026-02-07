import { useState, useEffect } from 'react';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";


export default function Cadastro() {
    const [pessoas, setPessoas] = useState([]);

    const schema = yup.object({
        nome: yup.string().required("O nome é obrigatório"),
        motivo: yup.string().required("O motivo é obrigatório"),
    }).required();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        resolver: yupResolver(schema)
    });

    const buscarDados = () => {
        fetch('http://localhost:3000/pessoas')
            .then(response => response.json())
            .then(dados => setPessoas(dados));
    };

    useEffect(() => {
        buscarDados();
    }, []);

    const onSubmit = (data) => {
        fetch('http://localhost:3000/pessoas', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        })
            .then(response => {
                if (response.ok) {
                    alert("Cadastro realizado com sucesso!");
                    reset();
                    buscarDados();
                }
            });
    };

    return (
        <>
            <h2>Faça o seu cadastro</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
                <label>Nome:</label>
                <input
                    type="text"
                    className="form-control mt-3"
                    {...register("nome")}
                />
                <p style={{ color: "red" }}>{errors.nome?.message}</p>

                <label>Por que escolheu nossos cursos?</label>
                <textarea
                    className="form-control mt-3"
                    {...register("motivo")}
                />
                <p style={{ color: "red" }}>{errors.motivo?.message}</p>

                <button type="submit" className="btn btn-primary mt-3">Cadastrar</button>
            </form>

            <hr />
            <h3>Lista de Pessoas Cadastradas</h3>
            <table className="table table-striped mt-3">
                <thead>
                    <tr>
                        <th>Nome</th>
                        <th>Motivo</th>
                    </tr>
                </thead>
                <tbody>
                    {pessoas.map((p, index) => (
                        <tr key={index}>
                            <td>{p.nome}</td>
                            <td>{p.motivo}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}