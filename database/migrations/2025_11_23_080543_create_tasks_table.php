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
    Schema::create('tasks', function (Blueprint $table) {
        $table->id();
        $table->foreignId('parent_data_id')->constrained('parent_data')->onDelete('cascade'); // Parent
        $table->foreignId('user_id')->constrained()->onDelete('cascade'); // Owner
        $table->string('title');
        $table->text('description')->nullable();
        $table->enum('status', ['To Do', 'In Progress', 'In Review', 'Done', 'Closed'])->default('To Do');
        $table->enum('priority', ['Low', 'Normal', 'High', 'Urgent'])->default('Normal');
        $table->timestamps();
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};
