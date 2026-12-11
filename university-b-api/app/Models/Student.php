<?php

namespace App\Models;
// use Illuminate\Contracts\Auth\MustVerifyEmail;
//use Illuminate\Database\Eloquent\Factories\HasFactory;
//use Illuminate\Foundation\Auth\User as Authenticatable;
//use Illuminate\Notifications\Notifiable;

use Illuminate\Database\Eloquent\Model;//agregado

class Student extends Model
{
     protected $fillable = [
        'student_code',
        'identity_number',
        'first_name',
        'last_name',
        'program',
        'academic_level',
        'gpa',
        'academic_status',
    ];
    protected function casts(): array
        {
            return [
                'academic_level' => 'integer',
                'gpa' => 'decimal:2',
                'academic_status' => 'boolean',
            ];
        }
}
