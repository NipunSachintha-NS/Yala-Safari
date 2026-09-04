<?php

namespace App\Http\Controllers\Api;
use Illuminate\Http\Request;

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

    /**
     * Update package pricing and details from ERP.
     */
    public function update(Request $request, $id): JsonResponse
    {
        $package = SafariPackage::findOrFail($id);

        $validated = $request->validate([
            'base_price' => 'required|numeric|min:0',
            'duration_hours' => 'sometimes|numeric|min:1',
            'max_guests' => 'sometimes|integer|min:1|max:12',
        ]);

        $package->update($validated);

        return response()->json([
            'status' => 'success',
            'message' => "Updated pricing for {$package->name}",
            'data' => $package,
        ]);
    }
}
