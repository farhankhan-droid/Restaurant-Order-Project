<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Restaurant extends Model
{
    //

    public $incrementing = false; // because ID comes from JSON
    protected $keyType = 'int';

    protected $fillable = ['id','name','location','cuisine'];

    public function orders()
    {
        return $this->hasMany(order::class);
    }
}
