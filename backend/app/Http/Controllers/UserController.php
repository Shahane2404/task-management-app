<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index()
    {
        return User::select('id','name','email','is_available')->get();
    }

    public function toggleAvailability(User $user)
    {
        $user->is_available = !$user->is_available;
        $user->save();

        return response()->json($user);
    }
}
