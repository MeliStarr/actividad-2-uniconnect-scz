<?php

namespace App\Http\Controllers;
use App\Services\StudentService;
use Illuminate\Http\Request;

class StudentController extends Controller
{
    public function __construct(
        private StudentService $studentService
    ) {}

    public function index()
    {
        return response()->json($this->studentService->findAll());
    }

    public function show(int $id)
    {
        return response()->json($this->studentService->findOne($id));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'student_code' => 'required|string|unique:students,student_code',
            'identity_number' => 'required|string|unique:students,identity_number',
            'first_name' => 'required|string|max:100',
            'last_name' => 'required|string|max:100',
            'program' => 'required|string|max:100',
            'academic_level' => 'required|integer|min:1',
            'gpa' => 'required|numeric|min:0|max:20',
            'academic_status' => 'required|boolean',
        ]);

        return response()->json(
            $this->studentService->create($data),
            201
        );
    }

    public function update(Request $request, int $id)
    {
        $data = $request->validate([
            'student_code' => 'sometimes|string|unique:students,student_code,' . $id,
            'identity_number' => 'sometimes|string|unique:students,identity_number,' . $id,
            'first_name' => 'sometimes|string|max:100',
            'last_name' => 'sometimes|string|max:100',
            'program' => 'sometimes|string|max:100',
            'academic_level' => 'sometimes|integer|min:1',
            'gpa' => 'sometimes|numeric|min:0|max:20',
            'academic_status' => 'sometimes|boolean',
        ]);

        return response()->json(
            $this->studentService->update($id, $data)
        );
    }

    public function destroy(int $id)
    {
        $this->studentService->remove($id);

        return response()->json([
            'message' => 'Student deleted successfully'
        ]);
    }
}