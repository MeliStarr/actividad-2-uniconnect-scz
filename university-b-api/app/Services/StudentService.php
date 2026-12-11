<?php

namespace App\Services;
use App\Models\Student;

class StudentService
{
    public function findAll()
    {
        return Student::all();
    }

    public function findOne(int $id)
    {
        return Student::findOrFail($id);
    }

    public function create(array $data)
    {
        return Student::create($data);
    }

    public function update(int $id, array $data)
    {
        $student = Student::findOrFail($id);
        $student->update($data);

        return $student;
    }

    public function remove(int $id)
    {
        $student = Student::findOrFail($id);

        return $student->delete();
    }
}