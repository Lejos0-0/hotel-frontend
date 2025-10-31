import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Servicios para Habitaciones
export const habitacionService = {
  getAll: async () => {
    try {
      const response = await api.get('/habitaciones');
      return response.data;
    } catch (error) {
      console.error('Error al obtener habitaciones:', error);
      throw error;
    }
  },

 // En habitacionService, agrega:
getByNumero: async (numero) => {
  try {
    const response = await api.get(`/habitaciones/numero/${numero}`);
    return response.data;
  } catch (error) {
    console.error('Error al obtener habitación por número:', error);
    throw error;
  }
},

  create: async (habitacionData) => {
    try {
      const response = await api.post('/habitaciones', habitacionData);
      return response.data;
    } catch (error) {
      console.error('Error al crear habitación:', error);
      throw error;
    }
  },

  update: async (id, habitacionData) => {
    try {
      const response = await api.put(`/habitaciones/${id}`, habitacionData);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar habitación:', error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/habitaciones/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al eliminar habitación:', error);
      throw error;
    }
  },
};

// Servicios para Reservas
export const reservaService = {
  // Obtener todas las reservas
  getAll: async () => {
    try {
      const response = await api.get('/reservas');
      return response.data;
    } catch (error) {
      console.error('Error al obtener reservas:', error);
      throw error;
    }
  },

  // Obtener una reserva por ID
  getById: async (id) => {
    try {
      const response = await api.get(`/reservas/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al obtener reserva:', error);
      throw error;
    }
  },

  // Crear nueva reserva
  create: async (reservaData) => {
    try {
      const response = await api.post('/reservas', reservaData);
      return response.data;
    } catch (error) {
      console.error('Error al crear reserva:', error);
      throw error;
    }
  },

  // Actualizar reserva
  update: async (id, reservaData) => {
    try {
      const response = await api.put(`/reservas/${id}`, reservaData);
      return response.data;
    } catch (error) {
      console.error('Error al actualizar reserva:', error);
      throw error;
    }
  },

  // Eliminar reserva
  delete: async (id) => {
    try {
      const response = await api.delete(`/reservas/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error al eliminar reserva:', error);
      throw error;
    }
  },

  // Cambiar estado de reserva
  cambiarEstado: async (id, estado) => {
    try {
      const response = await api.patch(`/reservas/${id}/estado`, { estado });
      return response.data;
    } catch (error) {
      console.error('Error al cambiar estado de reserva:', error);
      throw error;
    }
  },

  // Verificar disponibilidad
  verificarDisponibilidad: async (fecha_entrada, fecha_salida) => {
    try {
      const response = await api.get('/reservas/disponibilidad', {
        params: { fecha_entrada, fecha_salida }
      });
      return response.data;
    } catch (error) {
      console.error('Error al verificar disponibilidad:', error);
      throw error;
    }
  }
};

export default api;