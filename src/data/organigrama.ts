import type { OrgNode } from './types';

export const organigrama: OrgNode = {
  titulo: 'Gerencia',
  nombre: 'Valeria Restrepo Gómez',
  children: [
    {
      titulo: 'Asistente de Gerencia',
      nombre: 'Mariana Cárdenas López',
    },
    {
      titulo: 'Dirección de Talento Humano',
      nombre: 'Paula Andrea Mejía Torres',
      children: [
        {
          titulo: 'Analista de Talento Humano',
          nombre: 'Camila Ríos Hernández',
        },
        {
          titulo: 'Área de Nómina',
          nombre: '',
          children: [
            { titulo: 'Analista de Nómina', nombre: 'Santiago Valencia Ruiz' },
            { titulo: 'Asistente de Nómina', nombre: 'Isabella Ospina Ramírez' },
            { titulo: 'Auxiliar de Nómina', nombre: 'Daniela Muñoz Castro' },
          ],
        },
        {
          titulo: 'Área de SST',
          nombre: '',
          children: [
            { titulo: 'Aux SST', nombre: 'Natalia Pardo Gil' },
            { titulo: 'Asistente de SST', nombre: 'Gabriela Suárez Molina' },
          ],
        },
        {
          titulo: 'Talento Humano',
          nombre: '',
          children: [
            { titulo: 'Auxiliar de Capacitación', nombre: 'Mateo Herrera Vargas' },
            { titulo: 'Auxiliar Evaluación de Desempeño', nombre: 'Luciana Álvarez Peña' },
            { titulo: 'Auxiliar de Bienestar', nombre: 'Sara Montoya Vélez' },
            { titulo: 'Auxiliar de Reclutamiento y Selección', nombre: 'Juliana Castaño Rojas' },
            { titulo: 'Coord./Analista Estructura de Cargos', nombre: 'Manuela Franco Ortiz' },
            { titulo: 'Coord./Analista de Tecnología y Marketing', nombre: 'Nicolás Giraldo Pérez' },
          ],
        },
      ],
    },
    {
      titulo: 'Área Financiera',
      nombre: '',
      children: [
        { titulo: 'Director Financiero', nombre: 'Felipe Sánchez Marín' },
        { titulo: 'Coordinador Financiero', nombre: 'Tomás Benítez Roldán' },
        { titulo: 'Auxiliar Contable', nombre: 'María José Duque Salazar' },
        { titulo: 'Asistente Financiero', nombre: 'Alejandra León Arias' },
      ],
    },
    {
      titulo: 'Área Administrativa',
      nombre: '',
      children: [
        { titulo: 'Director Administrativo', nombre: 'David Quintero Morales' },
        { titulo: 'Analista Administrativa', nombre: 'Laura Ceballos Restrepo' },
      ],
    },
    {
      titulo: 'Operación y Servicios',
      nombre: '',
      children: [
        { titulo: 'Auxiliar TICS', nombre: 'Samuel Rincón Mejía' },
        { titulo: 'Asistente Gestión Documental', nombre: 'Adriana López Valencia' },
        { titulo: 'Auxiliar Gestión Documental (Archivo)', nombre: 'Carolina Marín Soto' },
        { titulo: 'Auxiliar de Calidad', nombre: 'Antonia Vélez Cardona' },
        { titulo: 'Auxiliar Atención al Cliente', nombre: 'Isabel García Nieto' },
        { titulo: 'Ejecutivo en Ventas', nombre: 'Valentina Rojas Cano' },
      ],
    },
  ],
};

