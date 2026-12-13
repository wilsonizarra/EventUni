import { useState, useEffect } from 'react'
import './App.css'

import Sidebar from './components/Sidebar'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import Events from './components/Events'
import Participants from './components/Participants'
import Registrations from './components/Registrations'
import api from './api'

function App() {
  const [activePage, setActivePage] = useState('Inicio')

  const [events, setEvents] = useState([])
  const [participants, setParticipants] = useState([])
  const [registrations, setRegistrations] = useState([])

  // CARGAR EVENTOS DESDE EL BACKEND
  useEffect(() => {
  async function cargarEventos() {
    try {
      const respuesta = await api.get('/eventos')

      const eventosAdaptados = respuesta.data.map(evento => ({
        id: evento.id,
        title: evento.nombre,
        category: evento.categoria,
        date: evento.fecha,
        place: evento.lugar,
        status: evento.estado
      }))

      setEvents(eventosAdaptados)
    } catch (error) {
      console.error('Error al cargar eventos:', error)
      window.alert('No se pudieron cargar los eventos.')
    }
  }

  async function cargarParticipantes() {
    try {
      const respuesta = await api.get('/participantes')

      const participantesAdaptados = respuesta.data.map(participante => ({
        id: participante.id,
        name: participante.nombre,
        email: participante.correo,
        phone: participante.telefono,
        career: participante.carrera
      }))

      setParticipants(participantesAdaptados)
    } catch (error) {
      console.error('Error al cargar participantes:', error)
      window.alert('No se pudieron cargar los participantes.')
    }
  }

  cargarEventos()
  cargarParticipantes()
}, [])

  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const emptyEvent = {
    title: '',
    category: 'Conferencia',
    date: '',
    place: '',
    status: 'Inscripciones abiertas'
  }

  const emptyParticipant = {
    name: '',
    email: '',
    phone: '',
    career: ''
  }

  const emptyRegistration = {
    participantId: '',
    eventId: ''
  }

  const [eventForm, setEventForm] = useState(emptyEvent)
  const [participantForm, setParticipantForm] = useState(emptyParticipant)
  const [registrationForm, setRegistrationForm] = useState(emptyRegistration)

  // FILTRAR EVENTOS
  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(search.toLowerCase())
  )

  // FILTRAR PARTICIPANTES
  const filteredParticipants = participants.filter(participant =>
    participant.name.toLowerCase().includes(search.toLowerCase()) ||
    participant.email.toLowerCase().includes(search.toLowerCase())
  )

  // FILTRAR INSCRIPCIONES
  const filteredRegistrations = registrations.filter(registration => {
    const participant = participants.find(
      p => p.id === registration.participantId
    )

    const event = events.find(
      e => e.id === registration.eventId
    )

    const searchText =
      `${participant?.name || ''} ${event?.title || ''}`.toLowerCase()

    return searchText.includes(search.toLowerCase())
  })

  // NAVEGACIÓN
  function changePage(page) {
    setActivePage(page)
    setShowForm(false)
    setEditingId(null)
    setSearch('')
  }

  // EVENTOS
  async function saveEvent(e) {
    e.preventDefault()

    try {
      const datosEvento = {
        nombre: eventForm.title,
        categoria: eventForm.category,
        fecha: eventForm.date,
        lugar: eventForm.place,
        estado: eventForm.status
      }

      if (editingId !== null) {
        await api.put(`/eventos/${editingId}`, datosEvento)
        window.alert('Evento actualizado correctamente.')
      } else {
        await api.post('/eventos', datosEvento)
        window.alert('Evento registrado correctamente.')
      }

      const respuesta = await api.get('/eventos')

      const eventosAdaptados = respuesta.data.map(evento => ({
        id: evento.id,
        title: evento.nombre,
        category: evento.categoria,
        date: evento.fecha,
        place: evento.lugar,
        status: evento.estado
      }))

      setEvents(eventosAdaptados)
      setEventForm(emptyEvent)
      setEditingId(null)
      setShowForm(false)

    } catch (error) {
      console.error('Error al guardar evento:', error)
      window.alert(error.response?.data?.error || 'No se pudo guardar el evento.')
    }
  }

  function editEvent(event) {
    setEventForm({
      title: event.title,
      category: event.category,
      date: event.date,
      place: event.place,
      status: event.status
    })

    setEditingId(event.id)
    setShowForm(true)
  }

  async function deleteEvent(id) {
    if (window.confirm('¿Deseas eliminar este evento?')) {
      try {
        await api.delete(`/eventos/${id}`)

        setEvents(events.filter(event => event.id !== id))

        setRegistrations(
          registrations.filter(item => item.eventId !== id)
        )

        window.alert('Evento eliminado correctamente.')
      } catch (error) {
        console.error('Error al eliminar evento:', error)
        window.alert(
          error.response?.data?.error || 'No se pudo eliminar el evento.'
        )
      }
    }
  }

  function openEventForm() {
    setEventForm(emptyEvent)
    setEditingId(null)
    setShowForm(true)
  }

  // PARTICIPANTES

// PARTICIPANTES
async function saveParticipant(e) {
  e.preventDefault()

  try {
    const datosParticipante = {
      nombre: participantForm.name,
      correo: participantForm.email,
      telefono: participantForm.phone,
      carrera: participantForm.career
    }

    if (editingId !== null) {
      await api.put(`/participantes/${editingId}`, datosParticipante)
      window.alert('Participante actualizado correctamente.')
    } else {
      await api.post('/participantes', datosParticipante)
      window.alert('Participante registrado correctamente.')
    }

    const respuesta = await api.get('/participantes')

    const participantesAdaptados = respuesta.data.map(participante => ({
      id: participante.id,
      name: participante.nombre,
      email: participante.correo,
      phone: participante.telefono,
      career: participante.carrera
    }))

    setParticipants(participantesAdaptados)
    setParticipantForm(emptyParticipant)
    setEditingId(null)
    setShowForm(false)

  } catch (error) {
    console.error('Error al guardar participante:', error)
    window.alert(
      error.response?.data?.error || 'No se pudo guardar el participante.'
    )
  }
}
   
function editParticipant(participant) {
  setParticipantForm({
    name: participant.name,
    email: participant.email,
    phone: participant.phone,
    career: participant.career
  })

  setEditingId(participant.id)
  setShowForm(true)
}

async function deleteParticipant(id) {
  if (window.confirm('¿Deseas eliminar este participante?')) {
    try {
      await api.delete(`/participantes/${id}`)

      setParticipants(participants.filter(
        participant => participant.id !== id
      ))

      setRegistrations(registrations.filter(
        item => item.participantId !== id
      ))

      window.alert('Participante eliminado correctamente.')

    } catch (error) {
      console.error('Error al eliminar participante:', error)
      window.alert(
        error.response?.data?.error || 'No se pudo eliminar el participante.'
      )
    }
  }
}


  function openParticipantForm() {
    setParticipantForm(emptyParticipant)
    setEditingId(null)
    setShowForm(true)
  }

  // INSCRIPCIONES
  async function saveRegistration(e) {
  e.preventDefault()

  try {
    const datosInscripcion = {
      participante_id: Number(registrationForm.participantId),
      evento_id: Number(registrationForm.eventId),
      fecha: new Date().toISOString().slice(0, 10),
      estado: 'Confirmada'
    }

    await api.post('/inscripciones', datosInscripcion)

    const respuesta = await api.get('/inscripciones')

    const inscripcionesAdaptadas = respuesta.data.map(inscripcion => ({
      id: inscripcion.id,
      participantId: inscripcion.participante_id,
      participantName: inscripcion.participante,
      eventId: inscripcion.evento_id,
      eventName: inscripcion.evento,
      date: inscripcion.fecha,
      status: inscripcion.estado
    }))

    setRegistrations(inscripcionesAdaptadas)
    setRegistrationForm(emptyRegistration)
    setShowForm(false)

    window.alert('Inscripción registrada correctamente.')

  } catch (error) {
    console.error('Error al registrar inscripción:', error)

    window.alert(
      error.response?.data?.error ||
      'No se pudo registrar la inscripción.'
    )
  }
}
// CARGAR INSCRIPCIONES DESDE EL BACKEND
useEffect(() => {
  async function cargarInscripciones() {
    try {
      const respuesta = await api.get('/inscripciones')

      const inscripcionesAdaptadas = respuesta.data.map(inscripcion => ({
        id: inscripcion.id,
        participantId: inscripcion.participante_id,
        participantName: inscripcion.participante,
        eventId: inscripcion.evento_id,
        eventName: inscripcion.evento,
        date: inscripcion.fecha,
        status: inscripcion.estado
      }))

      setRegistrations(inscripcionesAdaptadas)
    } catch (error) {
      console.error('Error al cargar inscripciones:', error)
    }
  }

  cargarInscripciones()
}, [])

  async function cancelRegistration(id) {
  if (window.confirm('¿Deseas cancelar esta inscripción?')) {
    try {
      await api.delete(`/inscripciones/${id}`)

      const respuesta = await api.get('/inscripciones')

      const inscripcionesAdaptadas = respuesta.data.map(inscripcion => ({
        id: inscripcion.id,
        participantId: inscripcion.participante_id,
        participantName: inscripcion.participante,
        eventId: inscripcion.evento_id,
        eventName: inscripcion.evento,
        date: inscripcion.fecha,
        status: inscripcion.estado
      }))

      setRegistrations(inscripcionesAdaptadas)

      window.alert('Inscripción cancelada correctamente.')
    } catch (error) {
      console.error('Error al cancelar inscripción:', error)

      window.alert(
        error.response?.data?.error ||
        'No se pudo cancelar la inscripción.'
      )
    }
  }
}

  function openRegistrationForm() {
    setRegistrationForm(emptyRegistration)
    setShowForm(true)
  }

  // INTERFAZ PRINCIPAL
  return (
    <div className="app-container">

      <Sidebar
        activePage={activePage}
        changePage={changePage}
      />

      <main className="main-content">

        <Header activePage={activePage} />

        {activePage === 'Inicio' && (
          <Dashboard
            events={events}
            participants={participants}
            registrations={registrations}
            changePage={changePage}
          />
        )}

        {activePage === 'Eventos' && (
          <Events
            events={events}
            filteredEvents={filteredEvents}
            search={search}
            setSearch={setSearch}
            showForm={showForm}
            editingId={editingId}
            eventForm={eventForm}
            setEventForm={setEventForm}
            saveEvent={saveEvent}
            openEventForm={openEventForm}
            editEvent={editEvent}
            deleteEvent={deleteEvent}
            setShowForm={setShowForm}
          />
        )}

        {activePage === 'Participantes' && (
          <Participants
            filteredParticipants={filteredParticipants}
            search={search}
            setSearch={setSearch}
            showForm={showForm}
            editingId={editingId}
            participantForm={participantForm}
            setParticipantForm={setParticipantForm}
            saveParticipant={saveParticipant}
            openParticipantForm={openParticipantForm}
            editParticipant={editParticipant}
            deleteParticipant={deleteParticipant}
            setShowForm={setShowForm}
          />
        )}

        {activePage === 'Inscripciones' && (
          <Registrations
            filteredRegistrations={filteredRegistrations}
            participants={participants}
            events={events}
            search={search}
            setSearch={setSearch}
            showForm={showForm}
            registrationForm={registrationForm}
            setRegistrationForm={setRegistrationForm}
            saveRegistration={saveRegistration}
            openRegistrationForm={openRegistrationForm}
            cancelRegistration={cancelRegistration}
            setShowForm={setShowForm}
          />
        )}

        <footer>
          EventUni · Plataforma de gestión de eventos universitarios
        </footer>

      </main>
    </div>
  )
}

export default App