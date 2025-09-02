<?php

namespace App\Http\Controllers;

use App\Models\Status;
use Illuminate\Http\Request;

class StatusController extends Controller
{
    // GET /api/statuses
    public function index()
    {
        return response()->json(Status::all());
    }
}

