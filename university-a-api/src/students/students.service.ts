import { 
    Injectable,
    NotFoundException,
    BadRequestException,//edit m
    OnModuleInit,//agregado pq permite ejecutar una funcion al iniciar el servicio
} 
from '@nestjs/common';
//trabaja en memoria
//import { Student } from './interfaces/student.interface.js';
//import { STUDENTS } from './data/students.data.js';

//herramienta para trabajar con PostgreSQL mediante TypeORM
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, MoreThanOrEqual } from 'typeorm';

import { StudentEntity } from './entities/student.entity.js';//entidad que representa la tabla students en postgre
//lomismo
import { STUDENTS } from './data/students.data.js';

@Injectable()
//export class StudentsService {
export class StudentsService implements OnModuleInit {
    //private readonly students: Student[] = STUDENTS;//
    //conecta el servicio
    constructor(
        @InjectRepository(StudentEntity)
        private readonly studentsRepository: Repository<StudentEntity>,
    ) {}
    //se ejecuta al iniciar el servicio
    async onModuleInit() {
        const total = await this.studentsRepository.count();//cuenta stud
        if (total === 0) {
            const estudiantes = STUDENTS.map(
                ({ id, ...student }) => ({...student,
                    estado: student.estado.trim() as StudentEntity['estado'],
                }),
            );
            //guarda los estudiantes en postgree
            await this.studentsRepository.save(estudiantes);
        }
    }
    findAll(): Promise<StudentEntity[]> {
        return this.studentsRepository.find();
    }
    async FindOne(id: number): Promise<StudentEntity> {
        const student = await this.studentsRepository.findOneBy({ id });
        if (!student) {
            throw new NotFoundException('Estudiante no encontrado');
        }return student;
    }
    FindByDocument(documento: string): Promise<StudentEntity[]> {
        return this.studentsRepository.findBy({ documento });
    }
    FindByActive(): Promise<StudentEntity[]> {
        return this.studentsRepository.findBy({
            estado: 'ACTIVO',
        });
    }
    async validateEnrollment(matricula: string) {
        const student = await this.studentsRepository.findOneBy({ matricula,
        });

        if (!student) {
            throw new NotFoundException(
                'Matricula no encontrada',
            );
        }return {
            matricula: student.matricula,
        };
    }

    //Buscar estudiantes por semestre
    async FindBySemester(semestre: number): Promise<StudentEntity[]> {
        if (semestre < 1) {
            throw new BadRequestException('Semestre no valido');
        }
        return this.studentsRepository.findBy({ semestre });
    }

    //Buscar estudiantes por carrera
    async FindByCareer(carrera: string): Promise<StudentEntity[]> {
        if (!carrera.trim()) {
            throw new BadRequestException('Debe ingresar una carrera');
            
        }return this.studentsRepository.findBy({
            carrera: ILike(carrera.trim()),//myauscula, etc
        });
    }

    //Listar estudiantes graduados
    FindGraduated(): Promise<StudentEntity[]> {
        return this.studentsRepository.findBy({
            estado: 'GRADUADO',
        });
    }

    //Consultar estudiantes por promedio igual o superior al solicitado
    async FindByAverage(promedio: number): Promise<StudentEntity[]> {
        if (promedio < 0 || promedio > 100) {
            throw new BadRequestException('El promedio debe estar entre 0 y 100');
        } return this.studentsRepository.findBy({
            promedio: MoreThanOrEqual(promedio),
        });
    }

    //Generar estadistica academica
    async GetAcademicStatistics() {
        const students = await this.studentsRepository.find();
        const total = students.length;

        const graduados = students.filter(
            (item) => item.estado === 'GRADUADO',
        ).length;

        const activos = students.filter(
            (item) => item.estado === 'ACTIVO',
        ).length;

        const inactivos = students.filter(
            (item) => item.estado === 'INACTIVO',
        ).length;

        const retirados = students.filter(
            (item) => item.estado === 'RETIRADO',
        ).length;

        const promedioGeneral = total > 0
            ? students.reduce(
                (suma, item) => suma + item.promedio, 0,
            ) / total
            : 0;

        return {
            totalEstudiantes: total,
            estudiantesActivos: activos,
            estudiantesInactivos: inactivos,
            estudiantesGraduados: graduados,
            estudiantesRetirados: retirados,
            promedioGeneral: Number(promedioGeneral.toFixed(2)),
        };
    }
    async findByMatricula(matricula: string): Promise<StudentEntity | null> {
  return this.studentsRepository.findOneBy({ matricula });
}

}
    /*findAll(): Student[] {
        return this.students;
    }
    FindOne(id: number): Student {
        const student = this.students.find((item) => item.id === id);
        if (!student) {
            throw new NotFoundException('Estudiante no encontrado');
        }
        return student;
    }
    FindByDocument(documento: string): Student[] {
        return this.students.filter(
            (item) => item.documento === documento,
        );
    }
    FindByActive(): Student[] {
        return this.students.filter(
            (item) => item.estado === 'ACTIVO',
        );
    }
    validateEnrollment(matricula: string) {
        const student = this.students.find(
            (item) => item.matricula === matricula,
        );
        if (!student) {
            throw new NotFoundException(
                'Matricula no encontrada',
            );
        }
        return{
            matricula: student.matricula,
            
        }
    }

    //Buscar estudiantes por semestre
    FindBySemester(semestre: number): Student[] {
        if (semestre < 1) {
            throw new BadRequestException('Semestre no valido');
        }
        return this.students.filter(
            (item) => item.semestre === semestre,
        );
    }//Buscar estudiantes por carrera
    FindByCareer(carrera: string): Student[] {
        if (!carrera.trim()) {
            throw new BadRequestException('Debe ingresar una carrera');
        }
        return this.students.filter(
            (item) => item.carrera.toLowerCase() === carrera.trim().toLowerCase(),
        );
    }//Listar estudiantes graduados
    FindGraduated(): Student[] {
        return this.students.filter(
            (item) => item.estado.trim() === 'GRADUADO',
        );
    }//Consultar estudiantes por promedio igual o superior al solicitado
    FindByAverage(promedio: number): Student[] {
        if (promedio < 0 || promedio > 100) {
            throw new BadRequestException('El promedio debe estar entre 0 y 100');
        }
        return this.students.filter(
            (item) => item.promedio >= promedio,
        );
    }//Generar estadistica academica
    GetAcademicStatistics() {
        const total = this.students.length;
        const graduados = this.students.filter(
            (item) => item.estado.trim() === 'GRADUADO',
        ).length;

        const activos = this.students.filter(
            (item) => item.estado.trim() === 'ACTIVO',
        ).length;

        const inactivos = this.students.filter(
            (item) => item.estado.trim() === 'INACTIVO',
        ).length;

        const retirados = this.students.filter(
            (item) => item.estado.trim() === 'RETIRADO',
        ).length;

        const promedioGeneral = total > 0
            ? this.students.reduce((suma, item) => suma + item.promedio, 0) / total
            : 0;

        return {
            totalEstudiantes: total,
            estudiantesActivos: activos,
            estudiantesInactivos: inactivos,
            estudiantesGraduados: graduados,
            estudiantesRetirados: retirados,
            promedioGeneral: Number(promedioGeneral.toFixed(2)),
        };
    }

}*/
