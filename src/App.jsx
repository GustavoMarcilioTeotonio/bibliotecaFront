import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [estudantes, setEstudantes] = useState([]);
  const [form, setForm] = useState({
    id: null,
    nome: "",
    matricula: "",
    serie: "",
    telefone: "",
  });

  const API_URL = "http://localhost:8080/api/estudantes"; 

  const listarEstudantes = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setEstudantes(data);
  };

  useEffect(() => {
    listarEstudantes();
  }, []);

  const salvarEstudante = async (e) => {
    e.preventDefault();

    const metodo = form.id ? "PUT" : "POST";
    const url = form.id ? `${API_URL}/${form.id}` : API_URL;

    await fetch(url, {
      method: metodo,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({ id: null, nome: "", matricula: "", serie: "", telefone: "" });
    listarEstudantes();
  };

  const deletarEstudante = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    listarEstudantes();
  };

  const editarEstudante = (estudante) => {
    setForm(estudante);
  };

  return (
    <div className="container">
      <h1>📚 Cadastro de Estudantes</h1>

      <form onSubmit={salvarEstudante} className="form">
        <input
          type="text"
          placeholder="Nome"
          value={form.nome}
          onChange={(e) => setForm({ ...form, nome: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Matrícula"
          value={form.matricula}
          onChange={(e) => setForm({ ...form, matricula: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Série"
          value={form.serie}
          onChange={(e) => setForm({ ...form, serie: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Telefone"
          value={form.telefone}
          onChange={(e) => setForm({ ...form, telefone: e.target.value })}
          required
        />
        <button type="submit">{form.id ? "Atualizar" : "Salvar"}</button>
      </form>

      <h2>Lista de Estudantes</h2>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Matrícula</th>
            <th>Série</th>
            <th>Telefone</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {estudantes.map((est) => (
            <tr key={est.id}>
              <td>{est.nome}</td>
              <td>{est.matricula}</td>
              <td>{est.serie}</td>
              <td>{est.telefone}</td>
              <td>
                <button onClick={() => editarEstudante(est)}>Editar</button>
                <button onClick={() => deletarEstudante(est.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;