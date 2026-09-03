<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Jeep extends Model
{
    use HasFactory;

    protected $fillable = [
        'vehicle_number',
        'jeep_type',
        'driver_name',
        'driver_phone',
        'status',
    ];

    public function bookings()
    {
        return $this->hasMany(Booking::class);
    }
}
