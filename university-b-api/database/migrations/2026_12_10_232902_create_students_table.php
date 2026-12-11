<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('students', function (Blueprint $table) {
            $table->id();

            $table->string('student_code')->unique();
            $table->string('identity_number')->unique();
            $table->string('first_name');
            $table->string('last_name');
            $table->string('program');
            $table->unsignedInteger('academic_level');//nivel academico
            $table->decimal('gpa', 5, 2);//prmedio
            $table->boolean('academic_status');//estado academico

            $table->timestamps();
        });
    }
    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('students');
    }
};
