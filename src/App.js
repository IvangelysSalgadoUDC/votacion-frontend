import React, { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://localhost:8080/api/votaciones';

function App() {
  const [votaciones, setVotaciones] = useState([]);
  const [form, setForm] = useState({
    fecha: '', partidoPolitico: '', candidato: '', votante: '',
    pais: '', departamento: '', ciudad: '', mesa: '',
    puestoPolitico: '', duracion: '', numeroTarjeton: ''
  });
  const [editId, setEditId] = useState(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { cargarVotaciones(); }, []);

  const cargarVotaciones = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setVotaciones(data);
    } catch { setError('Error al cargar votaciones'); }
  };

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const validar = () => {
    const campos = Object.values(form);
    if (campos.some(v => v.trim() === '')) { setError('Todos los campos son obligatorios'); return false; }
    return true;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setError(''); setMensaje('');
    if (!validar()) return;
    try {
      const url = editId ? `${API_URL}/${editId}` : API_URL;
      const method = editId ? 'PUT' : 'POST';
      const res = await fetch(url, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error();
      setMensaje(editId ? 'Votacion actualizada!' : 'Votacion creada!');
      setForm({ fecha: '', partidoPolitico: '', candidato: '', votante: '', pais: '', departamento: '', ciudad: '', mesa: '', puestoPolitico: '', duracion: '', numeroTarjeton: '' });
      setEditId(null);
      cargarVotaciones();
    } catch { setError('Error al guardar'); }
  };

  const handleEditar = v => {
    setEditId(v.id);
    setForm({ fecha: v.fecha, partidoPolitico: v.partidoPolitico, candidato: v.candidato, votante: v.votante, pais: v.pais, departamento: v.departamento, ciudad: v.ciudad, mesa: v.mesa, puestoPolitico: v.puestoPolitico, duracion: v.duracion, numeroTarjeton: v.numeroTarjeton });
    setMensaje(''); setError('');
  };

  const handleEliminar = async id => {
    if (!window.confirm('¿Eliminar esta votacion?')) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setMensaje('Votacion eliminada!');
      cargarVotaciones();
    } catch { setError('Error al eliminar'); }
  };

  const campos = [
    ['fecha','Fecha'],['partidoPolitico','Partido Politico'],['candidato','Candidato'],
    ['votante','Votante'],['pais','Pais'],['departamento','Departamento'],
    ['ciudad','Ciudad'],['mesa','Mesa'],['puestoPolitico','Puesto Politico'],
    ['duracion','Duracion'],['numeroTarjeton','Numero Tarjeton']
  ];

  return (
    <div style={{ fontFamily: 'Arial', maxWidth: 900, margin: '0 auto', padding: 20 }}>
      <h1 style={{ textAlign: 'center', color: '#0f3460' }}>Gestion de Votaciones</h1>

      {mensaje && <div style={{ background: '#d4edda', color: '#155724', padding: 10, borderRadius: 5, marginBottom: 10 }}>{mensaje}</div>}
      {error && <div style={{ background: '#f8d7da', color: '#721c24', padding: 10, borderRadius: 5, marginBottom: 10 }}>{error}</div>}

      <h2 style={{ color: '#0f3460' }}>{editId ? 'Editar Votacion' : 'Nueva Votacion'}</h2>
      <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 30 }}>
        {campos.map(([name, label]) => (
          <div key={name}>
            <label style={{ display: 'block', marginBottom: 3, fontWeight: 'bold', fontSize: 13 }}>{label}</label>
            <input name={name} value={form[name]} onChange={handleChange} style={{ width: '100%', padding: 8, borderRadius: 4, border: '1px solid #ccc', boxSizing: 'border-box' }} />
          </div>
        ))}
        <div style={{ gridColumn: 'span 2', display: 'flex', gap: 10 }}>
          <button type="submit" style={{ background: '#0f3460', color: 'white', padding: '10px 20px', border: 'none', borderRadius: 5, cursor: 'pointer' }}>
            {editId ? 'Actualizar' : 'Crear'}
          </button>
          {editId && <button type="button" onClick={() => { setEditId(null); setForm({ fecha: '', partidoPolitico: '', candidato: '', votante: '', pais: '', departamento: '', ciudad: '', mesa: '', puestoPolitico: '', duracion: '', numeroTarjeton: '' }); }} style={{ background: '#6c757d', color: 'white', padding: '10px 20px', border: 'none', borderRadius: 5, cursor: 'pointer' }}>Cancelar</button>}
        </div>
      </form>

      <h2 style={{ color: '#0f3460' }}>Lista de Votaciones</h2>
      {votaciones.length === 0 ? <p>No hay votaciones registradas.</p> : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#0f3460', color: 'white' }}>
              <th style={{ padding: 8 }}>ID</th>
              <th style={{ padding: 8 }}>Candidato</th>
              <th style={{ padding: 8 }}>Partido</th>
              <th style={{ padding: 8 }}>Ciudad</th>
              <th style={{ padding: 8 }}>Fecha</th>
              <th style={{ padding: 8 }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {votaciones.map((v, i) => (
              <tr key={v.id} style={{ background: i % 2 === 0 ? '#f9f9f9' : 'white' }}>
                <td style={{ padding: 8, textAlign: 'center' }}>{v.id}</td>
                <td style={{ padding: 8 }}>{v.candidato}</td>
                <td style={{ padding: 8 }}>{v.partidoPolitico}</td>
                <td style={{ padding: 8 }}>{v.ciudad}</td>
                <td style={{ padding: 8 }}>{v.fecha}</td>
                <td style={{ padding: 8, textAlign: 'center' }}>
                  <button onClick={() => handleEditar(v)} style={{ background: '#f0a500', color: 'white', border: 'none', padding: '5px 10px', borderRadius: 4, cursor: 'pointer', marginRight: 5 }}>Editar</button>
                  <button onClick={() => handleEliminar(v.id)} style={{ background: '#e74c3c', color: 'white', border: 'none', padding: '5px 10px', borderRadius: 4, cursor: 'pointer' }}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
