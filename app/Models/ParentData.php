<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ParentData extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'user_id'];

    // A ParentData belongs to a User
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // A ParentData has many Tasks
    public function tasks()
    {
        return $this->hasMany(Task::class);
    }
}
