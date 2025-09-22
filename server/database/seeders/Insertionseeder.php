<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Order;
use App\Models\Restaurant;
class Insertionseeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //
        $restaurantdata = json_decode(file_get_contents(storage_path('app/restaurants.json')),true);
        $ordersdata = json_decode(file_get_contents(storage_path('app/orders.json')),true);
        Restaurant::insert($restaurantdata);
        Order::insert($ordersdata);

        
        
    }
}
