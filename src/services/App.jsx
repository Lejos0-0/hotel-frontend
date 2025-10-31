import React, { useState, useEffect } from 'react';
import { habitacionService, reservaService } from './services/api';

function App() {
  const [currentView, setCurrentView] = useState('habitaciones');
  const [habitaciones, setHabitaciones] = useState([]);
  const [reservas, setReservas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Estados para modales de habitaciones
  const [showHabitacionModal, setShowHabitacionModal] = useState(false);
  const [editingHabitacion, setEditingHabitacion] = useState(null);
  const [habitacionForm, setHabitacionForm] = useState({
    numero: '',
    tipo: 'Individual',
    precio: '',
    disponible: true,
    descripcion: ''
  });

  // Estados para modales de reservas
  const [showReservaModal, setShowReservaModal] = useState(false);
  const [showDisponibilidadModal, setShowDisponibilidadModal] = useState(false);
  const [editingReserva, setEditingReserva] = useState(null);
  const [reservaForm, setReservaForm] = useState({
    numero_habitacion: '', // Cambiamos de habitacion_id a numero_habitacion
    nombre_cliente: '',
    email_cliente: '',
    telefono_cliente: '',
    fecha_entrada: '',
    fecha_salida: '',
    numero_huespedes: 1
  });

  // Estados para disponibilidad
  const [disponibilidadForm, setDisponibilidadForm] = useState({
    fecha_entrada: '',
    fecha_salida: ''
  });
  const [habitacionesDisponibles, setHabitacionesDisponibles] = useState([]);
  const [loadingDisponibilidad, setLoadingDisponibilidad] = useState(false);

  // Cargar datos al iniciar
  useEffect(() => {
    loadHabitaciones();
    loadReservas();
  }, []);

  // ========== FUNCIONES PARA HABITACIONES ==========
  const loadHabitaciones = async () => {
    try {
      setLoading(true);
      const data = await habitacionService.getAll();
      setHabitaciones(data);
      setError('');
    } catch (err) {
      setError('Error al cargar las habitaciones');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleHabitacionSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingHabitacion) {
        await habitacionService.update(editingHabitacion.id, habitacionForm);
        setSuccess('Habitación actualizada exitosamente');
      } else {
        await habitacionService.create(habitacionForm);
        setSuccess('Habitación creada exitosamente');
      }
      setShowHabitacionModal(false);
      resetHabitacionForm();
      loadHabitaciones();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar la habitación');
      setTimeout(() => setError(''), 5000);
    }
  };

  const handleHabitacionDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta habitación?')) {
      try {
        await habitacionService.delete(id);
        setSuccess('Habitación eliminada exitosamente');
        loadHabitaciones();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Error al eliminar la habitación');
        setTimeout(() => setError(''), 5000);
      }
    }
  };

  const handleHabitacionEdit = (habitacion) => {
    setEditingHabitacion(habitacion);
    setHabitacionForm({
      numero: habitacion.numero,
      tipo: habitacion.tipo,
      precio: habitacion.precio,
      disponible: Boolean(habitacion.disponible),
      descripcion: habitacion.descripcion || ''
    });
    setShowHabitacionModal(true);
  };

  const handleHabitacionCreate = () => {
    setEditingHabitacion(null);
    resetHabitacionForm();
    setShowHabitacionModal(true);
  };

  const resetHabitacionForm = () => {
    setHabitacionForm({
      numero: '',
      tipo: 'Individual',
      precio: '',
      disponible: true,
      descripcion: ''
    });
  };

  // ========== FUNCIONES PARA RESERVAS ==========
  const loadReservas = async () => {
    try {
      const data = await reservaService.getAll();
      setReservas(data);
      setError('');
    } catch (err) {
      console.error('Error cargando reservas:', err);
    }
  };

  // Función para buscar habitación por número y obtener su ID
  const buscarHabitacionPorNumero = async (numero) => {
    try {
      const habitacion = await habitacionService.getByNumero(numero);
      return habitacion.id;
    } catch (error) {
      throw new Error('Habitación no encontrada');
    }
  };

  const handleReservaSubmit = async (e) => {
    e.preventDefault();
    try {
      // Buscar el ID de la habitación por su número
      const habitacionId = await buscarHabitacionPorNumero(reservaForm.numero_habitacion);
      
      const reservaData = {
        habitacion_id: habitacionId,
        nombre_cliente: reservaForm.nombre_cliente,
        email_cliente: reservaForm.email_cliente,
        telefono_cliente: reservaForm.telefono_cliente,
        fecha_entrada: reservaForm.fecha_entrada,
        fecha_salida: reservaForm.fecha_salida,
        numero_huespedes: reservaForm.numero_huespedes
      };

      if (editingReserva) {
        await reservaService.update(editingReserva.id, reservaData);
        setSuccess('Reserva actualizada exitosamente');
      } else {
        await reservaService.create(reservaData);
        setSuccess('Reserva creada exitosamente');
      }
      setShowReservaModal(false);
      resetReservaForm();
      loadReservas();
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || err.message || 'Error al guardar la reserva');
      setTimeout(() => setError(''), 5000);
    }
  };

  const handleReservaDelete = async (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta reserva?')) {
      try {
        await reservaService.delete(id);
        setSuccess('Reserva eliminada exitosamente');
        loadReservas();
        setTimeout(() => setSuccess(''), 3000);
      } catch (err) {
        setError('Error al eliminar la reserva');
        setTimeout(() => setError(''), 5000);
      }
    }
  };

  const handleReservaEdit = (reserva) => {
    setEditingReserva(reserva);
    setReservaForm({
      numero_habitacion: reserva.habitacion_numero.toString(), // Usamos el número en lugar del ID
      nombre_cliente: reserva.nombre_cliente,
      email_cliente: reserva.email_cliente,
      telefono_cliente: reserva.telefono_cliente,
      fecha_entrada: reserva.fecha_entrada,
      fecha_salida: reserva.fecha_salida,
      numero_huespedes: reserva.numero_huespedes
    });
    setShowReservaModal(true);
  };

  const handleReservaCreate = () => {
    setEditingReserva(null);
    resetReservaForm();
    setShowReservaModal(true);
  };

  const resetReservaForm = () => {
    setReservaForm({
      numero_habitacion: '',
      nombre_cliente: '',
      email_cliente: '',
      telefono_cliente: '',
      fecha_entrada: '',
      fecha_salida: '',
      numero_huespedes: 1
    });
  };

  // ========== FUNCIONES PARA DISPONIBILIDAD ==========
  const handleBuscarDisponibilidad = async (e) => {
    e.preventDefault();
    try {
      setLoadingDisponibilidad(true);
      const data = await reservaService.verificarDisponibilidad(
        disponibilidadForm.fecha_entrada,
        disponibilidadForm.fecha_salida
      );
      setHabitacionesDisponibles(data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.error || 'Error al buscar disponibilidad');
    } finally {
      setLoadingDisponibilidad(false);
    }
  };

  const seleccionarHabitacionDisponible = (habitacion) => {
    setReservaForm({
      ...reservaForm,
      numero_habitacion: habitacion.numero.toString(), // Usamos el número directamente
      fecha_entrada: disponibilidadForm.fecha_entrada,
      fecha_salida: disponibilidadForm.fecha_salida
    });
    setShowDisponibilidadModal(false);
    setShowReservaModal(true);
  };

  // ========== FUNCIONES DE CIERRE ==========
  const closeHabitacionModal = () => {
    setShowHabitacionModal(false);
    setEditingHabitacion(null);
    resetHabitacionForm();
  };

  const closeReservaModal = () => {
    setShowReservaModal(false);
    setEditingReserva(null);
    resetReservaForm();
  };

  const closeDisponibilidadModal = () => {
    setShowDisponibilidadModal(false);
    setDisponibilidadForm({ fecha_entrada: '', fecha_salida: '' });
    setHabitacionesDisponibles([]);
  };

  // ========== DATOS PARA SELECTS ==========
  const tiposHabitacion = ['Individual', 'Doble', 'Suite', 'Familiar', 'Presidencial'];

  // ========== RENDERIZADO ==========
  return (
    <div className="container">
      {/* Header */}
      <div className="header">
        <h1>🏨 Sistema de Gestión Hotelera</h1>
        <p>Gestiona habitaciones y reservas de forma eficiente</p>
      </div>

      {/* Navegación */}
      <div className="navigation">
        <button 
          className={`nav-btn ${currentView === 'habitaciones' ? 'active' : ''}`}
          onClick={() => setCurrentView('habitaciones')}
        >
          🏨 Habitaciones ({habitaciones.length})
        </button>
        <button 
          className={`nav-btn ${currentView === 'reservas' ? 'active' : ''}`}
          onClick={() => setCurrentView('reservas')}
        >
          📅 Reservas ({reservas.length})
        </button>
      </div>

      {/* Mensajes */}
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      {/* VISTA DE HABITACIONES */}
      {currentView === 'habitaciones' && (
        <>
          <div className="controls">
            <h2>Habitaciones</h2>
            <button className="btn btn-primary" onClick={handleHabitacionCreate}>
              + Nueva Habitación
            </button>
          </div>

          {loading ? (
            <div className="loading">Cargando habitaciones...</div>
          ) : (
            <div className="habitaciones-grid">
              {habitaciones.map(habitacion => (
                <div 
                  key={habitacion.id} 
                  className={`habitacion-card ${!habitacion.disponible ? 'disponible-false' : ''}`}
                >
                  <div className="habitacion-header">
                    <div className="habitacion-numero">#{habitacion.numero}</div>
                    <div className="habitacion-tipo">{habitacion.tipo}</div>
                  </div>
                  
                  <div className="habitacion-precio">${habitacion.precio}/noche</div>
                  
                  <div className="habitacion-descripcion">
                    {habitacion.descripcion || 'Sin descripción'}
                  </div>
                  
                  <div className={`habitacion-disponible disponible-${habitacion.disponible}`}>
                    {habitacion.disponible ? 'Disponible' : 'No Disponible'}
                  </div>
                  
                  <div className="habitacion-actions">
                    <button 
                      className="btn btn-edit" 
                      onClick={() => handleHabitacionEdit(habitacion)}
                    >
                      Editar
                    </button>
                    <button 
                      className="btn btn-danger" 
                      onClick={() => handleHabitacionDelete(habitacion.id)}
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
              
              {habitaciones.length === 0 && (
                <div className="no-data">
                  <p>No hay habitaciones registradas.</p>
                  <button className="btn btn-primary" onClick={handleHabitacionCreate}>
                    Crear Primera Habitación
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* VISTA DE RESERVAS */}
      {currentView === 'reservas' && (
        <>
          <div className="controls">
            <h2>Reservas</h2>
            <div className="reserva-actions">
              <button className="btn btn-secondary" onClick={() => setShowDisponibilidadModal(true)}>
                🔍 Ver Disponibilidad
              </button>
              <button className="btn btn-primary" onClick={handleReservaCreate}>
                + Nueva Reserva
              </button>
            </div>
          </div>

          <div className="reservas-grid">
            {reservas.map(reserva => (
              <div key={reserva.id} className={`reserva-card estado-${reserva.estado}`}>
                <div className="reserva-header">
                  <div className="reserva-cliente">
                    <strong>{reserva.nombre_cliente}</strong>
                    <span className="reserva-email">{reserva.email_cliente}</span>
                  </div>
                  <div className={`reserva-estado estado-${reserva.estado}`}>
                    {reserva.estado}
                  </div>
                </div>
                
                <div className="reserva-info">
                  <div className="reserva-habitacion">
                    <strong>Habitación #{reserva.habitacion_numero}</strong> - {reserva.habitacion_tipo}
                  </div>
                  <div className="reserva-fechas">
                    📅 {reserva.fecha_entrada} → {reserva.fecha_salida}
                  </div>
                  <div className="reserva-details">
                    👥 {reserva.numero_huespedes} huésped(es) • 💰 ${reserva.total}
                  </div>
                  {reserva.telefono_cliente && (
                    <div className="reserva-telefono">📞 {reserva.telefono_cliente}</div>
                  )}
                </div>
                
                <div className="reserva-actions">
                  <button 
                    className="btn btn-edit" 
                    onClick={() => handleReservaEdit(reserva)}
                  >
                    Editar
                  </button>
                  <button 
                    className="btn btn-danger" 
                    onClick={() => handleReservaDelete(reserva.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
            
            {reservas.length === 0 && (
              <div className="no-data">
                <p>No hay reservas registradas.</p>
                <button className="btn btn-primary" onClick={handleReservaCreate}>
                  Crear Primera Reserva
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* MODAL DE HABITACIÓN */}
      {showHabitacionModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>{editingHabitacion ? 'Editar Habitación' : 'Nueva Habitación'}</h2>
            
            <form onSubmit={handleHabitacionSubmit}>
              <div className="form-group">
                <label>Número de Habitación:</label>
                <input
                  type="number"
                  value={habitacionForm.numero}
                  onChange={(e) => setHabitacionForm({...habitacionForm, numero: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Tipo de Habitación:</label>
                <select
                  value={habitacionForm.tipo}
                  onChange={(e) => setHabitacionForm({...habitacionForm, tipo: e.target.value})}
                  required
                >
                  {tiposHabitacion.map(tipo => (
                    <option key={tipo} value={tipo}>{tipo}</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Precio por Noche ($):</label>
                <input
                  type="number"
                  step="0.01"
                  value={habitacionForm.precio}
                  onChange={(e) => setHabitacionForm({...habitacionForm, precio: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Disponibilidad:</label>
                <select
                  value={habitacionForm.disponible}
                  onChange={(e) => setHabitacionForm({...habitacionForm, disponible: e.target.value === 'true'})}
                >
                  <option value={true}>Disponible</option>
                  <option value={false}>No Disponible</option>
                </select>
              </div>

              <div className="form-group">
                <label>Descripción:</label>
                <textarea
                  value={habitacionForm.descripcion}
                  onChange={(e) => setHabitacionForm({...habitacionForm, descripcion: e.target.value})}
                  rows="3"
                  placeholder="Descripción de la habitación..."
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-cancel" onClick={closeHabitacionModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingHabitacion ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE RESERVA */}
      {showReservaModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>{editingReserva ? 'Editar Reserva' : 'Nueva Reserva'}</h2>
            
            <form onSubmit={handleReservaSubmit}>
              <div className="form-group">
                <label>Número de Habitación:</label>
                <input
                  type="number"
                  value={reservaForm.numero_habitacion}
                  onChange={(e) => setReservaForm({...reservaForm, numero_habitacion: e.target.value})}
                  required
                  placeholder="Ej: 101, 102, 201..."
                />
                <small>Habitaciones disponibles: {habitaciones.map(h => h.numero).join(', ') || 'No hay habitaciones'}</small>
              </div>

              <div className="form-group">
                <label>Nombre del Cliente:</label>
                <input
                  type="text"
                  value={reservaForm.nombre_cliente}
                  onChange={(e) => setReservaForm({...reservaForm, nombre_cliente: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email del Cliente:</label>
                <input
                  type="email"
                  value={reservaForm.email_cliente}
                  onChange={(e) => setReservaForm({...reservaForm, email_cliente: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Teléfono del Cliente:</label>
                <input
                  type="text"
                  value={reservaForm.telefono_cliente}
                  onChange={(e) => setReservaForm({...reservaForm, telefono_cliente: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Fecha de Entrada:</label>
                <input
                  type="date"
                  value={reservaForm.fecha_entrada}
                  onChange={(e) => setReservaForm({...reservaForm, fecha_entrada: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Fecha de Salida:</label>
                <input
                  type="date"
                  value={reservaForm.fecha_salida}
                  onChange={(e) => setReservaForm({...reservaForm, fecha_salida: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Número de Huéspedes:</label>
                <input
                  type="number"
                  min="1"
                  value={reservaForm.numero_huespedes}
                  onChange={(e) => setReservaForm({...reservaForm, numero_huespedes: parseInt(e.target.value)})}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-cancel" onClick={closeReservaModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingReserva ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL DE DISPONIBILIDAD */}
      {showDisponibilidadModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>🔍 Verificar Disponibilidad</h2>
            
            <form onSubmit={handleBuscarDisponibilidad}>
              <div className="form-group">
                <label>Fecha de Entrada:</label>
                <input
                  type="date"
                  value={disponibilidadForm.fecha_entrada}
                  onChange={(e) => setDisponibilidadForm({...disponibilidadForm, fecha_entrada: e.target.value})}
                  required
                />
              </div>

              <div className="form-group">
                <label>Fecha de Salida:</label>
                <input
                  type="date"
                  value={disponibilidadForm.fecha_salida}
                  onChange={(e) => setDisponibilidadForm({...disponibilidadForm, fecha_salida: e.target.value})}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="button" className="btn btn-cancel" onClick={closeDisponibilidadModal}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary" disabled={loadingDisponibilidad}>
                  {loadingDisponibilidad ? 'Buscando...' : 'Buscar Disponibilidad'}
                </button>
              </div>
            </form>

            {habitacionesDisponibles.length > 0 && (
              <div className="disponibilidad-resultados">
                <h3>Habitaciones Disponibles ({habitacionesDisponibles.length})</h3>
                <div className="habitaciones-disponibles-grid">
                  {habitacionesDisponibles.map(habitacion => (
                    <div key={habitacion.id} className="habitacion-disponible-card">
                      <div className="habitacion-info">
                        <strong>#{habitacion.numero} - {habitacion.tipo}</strong>
                        <div>${habitacion.precio}/noche</div>
                        <div>{habitacion.noches} noches • Total: ${habitacion.total_estadia}</div>
                        <div className="descripcion">{habitacion.descripcion}</div>
                      </div>
                      <button 
                        className="btn btn-primary"
                        onClick={() => seleccionarHabitacionDisponible(habitacion)}
                      >
                        Seleccionar
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {habitacionesDisponibles.length === 0 && !loadingDisponibilidad && disponibilidadForm.fecha_entrada && (
              <div className="no-disponibilidad">
                No hay habitaciones disponibles para las fechas seleccionadas.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;