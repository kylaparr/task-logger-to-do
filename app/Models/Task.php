<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Task extends Model
{
    use HasFactory;

    protected $fillable = [
        'parent_data_id',
        'user_id',
        'title',
        'description',
        'status',
        'priority'
    ];

    // A Task belongs to a ParentData
    public function parentData()
    {
        return $this->belongsTo(ParentData::class);
    }

    // A Task belongs to a User
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
