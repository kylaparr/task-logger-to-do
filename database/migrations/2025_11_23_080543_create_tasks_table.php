<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tasks', function (Blueprint $table) {
            $table->id();

            // Task belongs to the logged-in user
            $table->foreignId('user_id')
                ->constrained()
                ->cascadeOnDelete();

            // ParentData for admin grouping (optional)
            $table->foreignId('parent_data_id')
                ->nullable() // normal users can leave this null
                ->constrained('parent_data')
                ->nullOnDelete()
                ->after('user_id');

            $table->string('title');
            $table->text('description')->nullable();

            // Task Logger status
            $table->enum('status', [
                'To Do',
                'In Progress',
                'In Review',
                'Done',
                'Closed'
            ])->default('To Do');

            // To-Do List priority
            $table->enum('priority', ['Low', 'Normal', 'High', 'Urgent'])
                ->default('Normal');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};
