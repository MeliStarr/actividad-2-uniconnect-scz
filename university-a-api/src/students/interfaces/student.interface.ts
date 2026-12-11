export interface Student {
  id: number;
  nombres: string;
  apellidos: string;
  matricula: string;
  carrera: string;
  semestre: number;
  promedio: number;
  documento: string;
  email: string;
  estado:'ACTIVO' | 'INACTIVO' | 'GRADUADO' | 'RETIRADO';
}
//select*from  students
//where estado = 'ACTIVO'
//return this.repository.find({ where: 
// { estado: 'ACTIVO' } 
// });
//si estan con Nest.js TypeORM, Prisma
//c# Entity Framework Core
//Java Hibernate
//php Eloquet
//python Django ORM,sqlchemy
/* id: number;
 // nombres: string;
  //apellidos: string;
  matricula: string;
  empresa: string;
  area: string;
  horas: number;
  modalidad: 'PRESENCIAL' | 'REMOTA' | 'HIBRIDA';//cadena o numero
  
  email: string;
  estado:'PENDIENTE' | 'APROBADA' | 'RECHAZADA';*/