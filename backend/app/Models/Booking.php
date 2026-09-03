<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    protected $guarded = [];

    public function package()
    {
        return $this->belongsTo(SafariPackage::class, 'safari_package_id');
    }

    public function jeep()
    {
        return $this->belongsTo(Jeep::class);
    }
}
