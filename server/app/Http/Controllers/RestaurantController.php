<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Restaurant;
use App\Models\Order;
class RestaurantController extends Controller
{
    //

    public function index(Request $request)
    {
       
      

       if(!is_null($request->q))
       {
        $q = $request->q;
            $restaurants = Restaurant::where('name', 'like', "%$q%")
                ->orWhere('location', 'like', "%$q%")
                ->orWhere('cuisine', 'like', "%$q%")
                ->get();
       }

       else if($request->has('sort'))
       {
         $order = $request->sort === 'desc' ? 'desc' : 'asc';
        $restaurants = Restaurant::orderBy('name', $order)->get();
       }
       else {
            $restaurants = Restaurant::all();
        }

         return response()->json($restaurants)->header('Access-Control-Allow-Origin', 'http://localhost:3000')
        ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    
    }

    public function Gettop3restaurants(Request $request)
{
    $from = $request->query('from', $request->from);
    $to = $request->query('to', $request->to);
    $limit = $request->query('limit', 3);

    $top = Order::whereBetween('order_time', [$from, $to])
        ->selectRaw('restaurant_id, SUM(order_amount) as revenue, COUNT(*) as orders_count, AVG(order_amount) as aov')
        ->groupBy('restaurant_id')
        ->orderByDesc('revenue')
        ->take($limit)
        ->get()
        ->map(function ($row) use ($from, $to) {
            $restaurant = Restaurant::find($row->restaurant_id);

           
            $peakHours = Order::where('restaurant_id', $row->restaurant_id)
                ->whereBetween('order_time', [$from, $to])
                ->selectRaw('DATE(order_time) as order_date, HOUR(order_time) as hour, COUNT(*) as count')
                ->groupBy('order_date', 'hour')
                ->orderByDesc('count')
                ->get()
                ->groupBy('order_date')
                ->map(fn($dayOrders) => $dayOrders->first()->hour);

            return [
                'id' => $restaurant->id,
                'name' => $restaurant->name,
                'revenue' => $row->revenue,
                'aov' => $row->aov,
                'orders_count' => $row->orders_count,
                'peak_hours' => $peakHours,
            ];
        });

    return response()
        ->json($top)
        ->header('Access-Control-Allow-Origin', 'http://localhost:3000')
        ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

public function GetAmountRange(Request $request)
{
    $minAmount = $request->minamount;
    $maxAmount = $request->maxamount;

    if (is_null($minAmount) || is_null($maxAmount)) {
        return response()->json(['error' => 'minAmount and maxAmount are required'], 400);
    }

    $top = Order::whereBetween('order_amount', [$minAmount, $maxAmount])
        ->selectRaw('restaurant_id, SUM(order_amount) as revenue, COUNT(*) as orders_count, AVG(order_amount) as aov')
        ->groupBy('restaurant_id')
        ->get()
        ->map(function ($row) use ($minAmount, $maxAmount) {
            $restaurant = Restaurant::find($row->restaurant_id);

            $peakHours = Order::where('restaurant_id', $row->restaurant_id)
                ->whereBetween('order_amount', [$minAmount, $maxAmount])
                ->selectRaw('DATE(order_time) as order_date, HOUR(order_time) as hour, COUNT(*) as count')
                ->groupBy('order_date', 'hour')
                ->orderByDesc('count')
                ->get()
                ->groupBy('order_date')
                ->map(fn($dayOrders) => $dayOrders->first()->hour);

            return [
                'id' => $restaurant->id,
                'name' => $restaurant->name,
                'revenue' => $row->revenue,
                'aov' => $row->aov,
                'orders_count' => $row->orders_count,
                'peak_hours' => $peakHours,
            ];
        });

    return response()->json($top)
    ->header('Access-Control-Allow-Origin', 'http://localhost:3000')
    ->header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
;
}


    public function Getrestaurantsbyhour(Request $request)

    {
         $fromHour = $request->query('fromHour');
    $toHour = $request->query('toHour');

    if (is_null($fromHour) || is_null($toHour)) {
        return response()->json(['error' => 'fromHour and toHour are required'], 400)
            ->header('Access-Control-Allow-Origin', 'http://localhost:3000')
            ->header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
            ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }

    $top = Order::whereRaw('HOUR(order_time) BETWEEN ? AND ?', [$fromHour, $toHour])
        ->selectRaw('restaurant_id, SUM(order_amount) as revenue, COUNT(*) as orders_count, AVG(order_amount) as aov')
        ->groupBy('restaurant_id')
        ->get()
        ->map(function ($row) {
            $restaurant = Restaurant::find($row->restaurant_id);

            $peakHours = Order::where('restaurant_id', $row->restaurant_id)
                ->selectRaw('HOUR(order_time) as hour, COUNT(*) as count')
                ->whereRaw('HOUR(order_time) BETWEEN ? AND ?', [request('fromHour'), request('toHour')])
                ->groupBy('hour')
                ->orderByDesc('count')
                ->get()
                ->pluck('count', 'hour');

            return [
                'id' => $restaurant->id,
                'name' => $restaurant->name,
                'revenue' => $row->revenue,
                'aov' => $row->aov,
                'orders_count' => $row->orders_count,
                'peak_hours' => $peakHours,
            ];
        });

    return response()->json($top)
        ->header('Access-Control-Allow-Origin', 'http://localhost:3000')
        ->header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }

   public function topRestaurants(Request $request)
{
    $from = $request->query('from', $request->from);
    $to = $request->query('to', $request->to);
    $restaurantName = $request->query('restaurantname', $request->restaurantname);
    $limit = $request->query('limit', 3);

    
    if ($restaurantName) {
        $restaurant = Restaurant::where('name', $restaurantName)->first();

        if (!$restaurant) {
            return response()->json(['error' => 'Restaurant not found'], 404);
        }

        $dailyTrends = Order::where('restaurant_id', $restaurant->id)
            ->whereBetween('order_time', [$from, $to])
            ->selectRaw('DATE(order_time) as order_date,
                         COUNT(*) as orders_count,
                         SUM(order_amount) as revenue,
                         AVG(order_amount) as aov')
            ->groupBy('order_date')
            ->orderBy('order_date', 'asc')
            ->get();

       
        $peakHours = Order::where('restaurant_id', $restaurant->id)
            ->whereBetween('order_time', [$from, $to])
            ->selectRaw('DATE(order_time) as order_date,
                         HOUR(order_time) as hour,
                         COUNT(*) as count')
            ->groupBy('order_date', 'hour')
            ->orderByDesc('count')
            ->get()
            ->groupBy('order_date')
            ->map(fn($dayOrders) => $dayOrders->first()->hour);

        return response()->json([
            'id' => $restaurant->id,
            'name' => $restaurant->name,
            'trends' => $dailyTrends,
            'peak_hours' => $peakHours,
        ])
        ->header('Access-Control-Allow-Origin', 'http://localhost:3000')
        ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    }

   
    $top = Order::whereBetween('order_time', [$from, $to])
        ->selectRaw('restaurant_id, SUM(order_amount) as revenue, COUNT(*) as orders_count, AVG(order_amount) as aov')
        ->groupBy('restaurant_id')
        ->orderByDesc('revenue')
        ->take($limit)
        ->get()
        ->map(function ($row) use ($from, $to) {
            $r = Restaurant::find($row->restaurant_id);

            $peakHours = Order::where('restaurant_id', $row->restaurant_id)
                ->whereBetween('order_time', [$from, $to])
                ->selectRaw('DATE(order_time) as order_date, HOUR(order_time) as hour, COUNT(*) as count')
                ->groupBy('order_date', 'hour')
                ->orderByDesc('count')
                ->get()
                ->groupBy('order_date')
                ->map(fn($dayOrders) => $dayOrders->first()->hour);

            return [
                'id' => $r->id,
                'name' => $r->name,
                'revenue' => $row->revenue,
                'aov' => $row->aov,
                'orders_count' => $row->orders_count,
                'peak_hours' => $peakHours,
            ];
        });

    return response()->json($top)
        ->header('Access-Control-Allow-Origin', 'http://localhost:3000')
        ->header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
        ->header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}


}
