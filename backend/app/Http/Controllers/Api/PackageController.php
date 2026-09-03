<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SafariPackage;
use Illuminate\Http\JsonResponse;

class PackageController extends Controller
{
    public function index(): JsonResponse
    {
        $packages = SafariPackage::all();
        return response()->json([
            'status' => 'success',
            'data' => $packages,
        ]);
    }
}
